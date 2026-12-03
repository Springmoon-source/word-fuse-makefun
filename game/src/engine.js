// engine.js — WORD FUSE rules: tracing, detonating, conduction, scoring,
// win/lose, and the hint solver. Pure state, no DOM, so the same code can
// be driven by mouse, keyboard, staged screenshots and headless tests.
import { PREFIX_SET, WORD_SET, isPlayableWord, wordCharge } from './dictionary.js';

export function createGame(level, levelIndex) {
  return {
    level,
    levelIndex,
    powered: new Set(),       // node ids gone live
    trace: [],                // node ids of the word being traced
    usedWords: new Set(),
    detonated: [],            // { word, charge, nodes }
    moves: 0,
    charge: 0,
    score: 0,
    hintsUsed: 0,
    status: 'playing',        // playing | won | lost
    feedback: { text: level.intro, kind: '' },
    hintPath: [],
    history: [],              // snapshots for Rewind
    lastDetonation: null,
  };
}

export function traceWord(game) {
  return game.trace.map((id) => game.level.byId.get(id).letter).join('');
}

export function gatePowered(game) {
  return game.powered.has('gate');
}

/** The feeder letter is the gate's only wire: a word that burns it
 *  without reaching the gate would seal the core forever, so such a
 *  trace can be drawn but never detonated. */
export function burnsGateLink(game) {
  return game.trace.includes(game.level.feeder) && !game.trace.includes('gate');
}

export function canDetonate(game) {
  return isPlayableWord(traceWord(game), game.usedWords) && !burnsGateLink(game);
}

/** A trace may start on an entry letter (wired to the source), on any
 *  unpowered letter touching the live frontier, or by tapping a live
 *  letter as the first letter of the word. */
export function isValidStart(game, nodeId) {
  const node = game.level.byId.get(nodeId);
  if (!node || game.status !== 'playing') return false;
  if (node.entry && !game.powered.has(nodeId)) return true;
  if (game.powered.has(nodeId)) return true;
  return game.level.neighbours.get(nodeId).some((id) => game.powered.has(id));
}

/** After the first letter, a trace steps to wired neighbours that are not
 *  already in the trace and not already live (live letters are wire, not
 *  fuel — reusing them would farm charge forever). The gate is the one
 *  exception a player aims for, and it starts unpowered like the rest. */
export function isValidStep(game, nodeId) {
  if (game.trace.length === 0) return isValidStart(game, nodeId);
  if (game.trace.includes(nodeId)) return false;
  if (game.powered.has(nodeId)) return false;
  const last = game.trace[game.trace.length - 1];
  return game.level.neighbours.get(last).includes(nodeId);
}

/** Node ids the player could legally add next. */
export function legalNextNodes(game) {
  if (game.status !== 'playing') return [];
  if (game.trace.length === 0) {
    return game.level.nodes.filter((n) => isValidStart(game, n.id)).map((n) => n.id);
  }
  const last = game.trace[game.trace.length - 1];
  return game.level.neighbours.get(last).filter((id) => isValidStep(game, id));
}

/** Legal next nodes whose letter keeps at least one bank word alive.
 *  These get the green ring, so a player never traces into a dead end
 *  without the board warning them first. */
export function viableNextNodes(game) {
  const prefix = traceWord(game);
  return legalNextNodes(game).filter((id) => {
    const next = prefix + game.level.byId.get(id).letter;
    return PREFIX_SET.has(next) || WORD_SET.has(next);
  });
}

export function startTrace(game, nodeId) {
  if (!isValidStart(game, nodeId)) {
    setFeedback(game, 'Start at a glowing entry or a live letter — charge only flows from the frontier.', 'bad');
    return false;
  }
  game.trace = [nodeId];
  game.hintPath = [];
  describeTrace(game);
  return true;
}

export function extendTrace(game, nodeId) {
  if (game.trace.length === 0) return startTrace(game, nodeId);
  if (nodeId === game.trace[game.trace.length - 1]) {
    game.trace.pop();
    describeTrace(game);
    return true;
  }
  const earlier = game.trace.indexOf(nodeId);
  if (earlier >= 0) {
    game.trace = game.trace.slice(0, earlier + 1);
    describeTrace(game);
    return true;
  }
  if (!isValidStep(game, nodeId)) {
    const node = game.level.byId.get(nodeId);
    if (game.powered.has(nodeId)) {
      setFeedback(game, `${node.letter} is already live wire. Trace through cold letters to extend the frontier.`, 'bad');
    } else {
      setFeedback(game, 'No wire there. A word follows the wires, one letter at a time.', 'bad');
    }
    return false;
  }
  game.trace.push(nodeId);
  describeTrace(game);
  return true;
}

export function clearTrace(game) {
  game.trace = [];
  game.hintPath = [];
  setFeedback(game, 'Trace cleared. The frontier is still live.', '');
}

export function popTrace(game) {
  game.trace.pop();
  describeTrace(game);
}

function describeTrace(game) {
  const word = traceWord(game);
  if (!word) {
    setFeedback(game, game.level.intro, '');
  } else if (burnsGateLink(game) && WORD_SET.has(word)) {
    setFeedback(game, `${word} ends on the gate link — add the gold ${game.level.gateLetter} to finish it.`, 'warn');
  } else if (isPlayableWord(word, game.usedWords)) {
    setFeedback(game, `${word} is live ammunition — DETONATE for ${wordCharge(word)} charge.`, 'good');
  } else if (WORD_SET.has(word) && game.usedWords.has(word)) {
    setFeedback(game, `${word} already detonated. Each word burns once.`, 'warn');
  } else if (PREFIX_SET.has(word)) {
    setFeedback(game, `Tracing ${word}… green rings keep a real word alive.`, '');
  } else {
    setFeedback(game, `${word} cannot grow into a bank word. Backspace and reroute.`, 'warn');
  }
}

export function setFeedback(game, text, kind) {
  game.feedback = { text, kind };
}

/** Detonate the traced word: its letters go live, charge is banked, and
 *  the circuit checks the two wake conditions (gate live + charge). */
export function detonate(game) {
  const word = traceWord(game);
  if (game.status !== 'playing') return null;
  if (word.length < 3) {
    setFeedback(game, 'Too short. A fuse needs at least 3 letters.', 'bad');
    return null;
  }
  if (game.usedWords.has(word)) {
    setFeedback(game, `${word} already detonated. Each word burns once.`, 'bad');
    return null;
  }
  if (!WORD_SET.has(word)) {
    setFeedback(game, `${word} is not in the word bank. Green rings show live prefixes.`, 'bad');
    return null;
  }
  if (burnsGateLink(game)) {
    setFeedback(game, `${word} would burn the gate link. End on the gold gate letter, or reroute.`, 'bad');
    return null;
  }
  game.history.push(snapshot(game));
  const charge = wordCharge(word);
  const fresh = game.trace.filter((id) => !game.powered.has(id));
  for (const id of game.trace) game.powered.add(id);
  game.usedWords.add(word);
  game.detonated.push({ word, charge, nodes: [...game.trace] });
  game.moves += 1;
  game.charge += charge;
  game.score += charge;
  game.lastDetonation = { word, charge, nodes: [...game.trace] };
  game.trace = [];
  game.hintPath = [];

  const gate = gatePowered(game);
  const charged = game.charge >= game.level.chargeTarget;
  if (gate && charged) {
    game.status = 'won';
    const bonus = (game.level.maxMoves - game.moves) * 25;
    game.score += bonus;
    setFeedback(game, `${word} +${charge} charge — gate live, core awake!`, 'good');
  } else if (game.moves >= game.level.maxMoves) {
    game.status = 'lost';
    setFeedback(game, gate
      ? `${word} +${charge}, but the core starved at ${game.charge}/${game.level.chargeTarget} charge.`
      : `${word} +${charge}, but the gate letter never went live.`, 'bad');
  } else if (gate && !charged) {
    setFeedback(game, `${word} +${charge} — gate is LIVE, core needs ${game.level.chargeTarget - game.charge} more charge!`, 'warn');
  } else if (!gate && charged) {
    setFeedback(game, `${word} +${charge} — charge banked. Now power the gold gate letter ${game.level.gateLetter}!`, 'warn');
  } else {
    setFeedback(game, `${word} detonated +${charge} charge. Frontier extended by ${fresh.length} letters.`, 'good');
  }
  return game.lastDetonation;
}

function snapshot(game) {
  return {
    powered: new Set(game.powered),
    usedWords: new Set(game.usedWords),
    detonated: game.detonated.map((d) => ({ ...d, nodes: [...d.nodes] })),
    moves: game.moves,
    charge: game.charge,
    score: game.score,
    status: game.status,
  };
}

/** Rewind the last detonation (one move back, score and all). */
export function rewind(game) {
  const snap = game.history.pop();
  if (!snap) {
    setFeedback(game, 'Nothing to rewind yet.', 'warn');
    return false;
  }
  Object.assign(game, snap);
  game.trace = [];
  game.hintPath = [];
  game.lastDetonation = null;
  setFeedback(game, 'Rewound one detonation. Reroute the fuse.', '');
  return true;
}

/** Stars for a won circuit: par or better with charge to spare is three. */
export function starsFor(game) {
  if (game.status !== 'won') return 0;
  if (game.moves <= game.level.par && game.charge >= game.level.chargeTarget * 1.1) return 3;
  if (game.moves <= game.level.par + 1) return 2;
  return 1;
}

/**
 * Hint solver: depth-first search over legal traces, pruned by the word
 * bank's prefix set, scoring each complete word by charge, fresh letters
 * and gate progress. Returns the best { word, path, charge } or null.
 * This is also the proof each circuit is solvable from any frontier the
 * solver itself would choose.
 */
export function findHint(game) {
  const candidates = [];
  const consider = (path, word) => {
    if (!isPlayableWord(word, game.usedWords)) return;
    // Never hint a word that burns the gate link without the gate.
    if (path.includes(game.level.feeder) && !path.includes('gate')) return;
    const fresh = path.filter((id) => !game.powered.has(id)).length;
    let value = wordCharge(word) + fresh * 6;
    if (path.includes('gate')) value += 90;
    // Prefer words whose last letter sits near the gate column.
    const lastNode = game.level.byId.get(path[path.length - 1]);
    value += lastNode.col * 4;
    candidates.push({ word, path: [...path], charge: wordCharge(word), value });
  };
  const walk = (path, word) => {
    if (word.length >= 3) consider(path, word);
    if (word.length >= 8) return;
    const last = path[path.length - 1];
    for (const nextId of game.level.neighbours.get(last)) {
      if (path.includes(nextId) || game.powered.has(nextId)) continue;
      const nextWord = word + game.level.byId.get(nextId).letter;
      if (!PREFIX_SET.has(nextWord) && !WORD_SET.has(nextWord)) continue;
      path.push(nextId);
      walk(path, nextWord);
      path.pop();
    }
  };
  for (const node of game.level.nodes) {
    if (!isValidStart(game, node.id)) continue;
    if (!PREFIX_SET.has(node.letter) && !WORD_SET.has(node.letter)) continue;
    walk([node.id], node.letter);
  }
  if (candidates.length === 0) return null;
  // One-move lookahead on the strongest candidates: a hint must never
  // walk the player into a frontier where the gate is unreachable.
  candidates.sort((a, b) => b.value - a.value);
  let best = null;
  for (const candidate of candidates.slice(0, 48)) {
    let value = candidate.value;
    const after = {
      ...game,
      powered: new Set([...game.powered, ...candidate.path]),
      usedWords: new Set([...game.usedWords, candidate.word]),
      trace: [],
      status: 'playing',
    };
    if (after.powered.has('gate')) {
      value += 70;
    } else if (gateWordExists(after)) {
      value += 55;
    } else {
      value -= 160; // gate sealed off: only if nothing else exists
    }
    // A follow-up word still available is worth a little too.
    if (value > -100 && candidates.length > 1) value += 5;
    if (!best || value > best.value) best = { ...candidate, value };
  }
  return best;
}

/** True when some legal word from this frontier ends on the gate. */
function gateWordExists(game) {
  let found = false;
  const walk = (path, word) => {
    if (found) return;
    if (word.length >= 3 && path[path.length - 1] === 'gate'
        && isPlayableWord(word, game.usedWords)) {
      found = true;
      return;
    }
    if (word.length >= 8) return;
    const last = path[path.length - 1];
    for (const nextId of game.level.neighbours.get(last)) {
      if (path.includes(nextId) || game.powered.has(nextId)) continue;
      const nextWord = word + game.level.byId.get(nextId).letter;
      if (!PREFIX_SET.has(nextWord) && !WORD_SET.has(nextWord)) continue;
      path.push(nextId);
      walk(path, nextWord);
      path.pop();
      if (found) return;
    }
  };
  for (const node of game.level.nodes) {
    if (!isValidStart(game, node.id)) continue;
    walk([node.id], node.letter);
    if (found) break;
  }
  return found;
}

/** Spend a hint: highlight the solver's best word and name it. */
export function useHint(game) {
  const hint = findHint(game);
  if (!hint) {
    setFeedback(game, 'No bank word reaches from this frontier. Rewind or restart the circuit.', 'bad');
    return null;
  }
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - 15);
  game.hintPath = hint.path;
  game.trace = [];
  setFeedback(game, `Hint: trace ${hint.word} for ${hint.charge} charge (−15 score).`, 'warn');
  return hint;
}

/** Find a concrete node path spelling `word` from a legal start, or null.
 *  Used by staged screenshots to play real moves through the real rules. */
export function findPathForWord(game, word) {
  const target = word.toUpperCase();
  let fallback = null;
  const walk = (path, spelled) => {
    if (spelled === target) {
      // Prefer a path ending on the gate: spelling THUNDER into the
      // gate R wakes the core, spelling it into a plain R does not.
      if (path[path.length - 1] === 'gate') return [...path];
      if (!fallback) fallback = [...path];
      return null;
    }
    if (spelled.length >= target.length) return null;
    const last = path[path.length - 1];
    const neighbours = [...game.level.neighbours.get(last)]
      .sort((a, b) => Number(b === 'gate') - Number(a === 'gate'));
    for (const nextId of neighbours) {
      if (path.includes(nextId) || game.powered.has(nextId)) continue;
      const node = game.level.byId.get(nextId);
      if (node.letter !== target[spelled.length]) continue;
      path.push(nextId);
      const found = walk(path, spelled + node.letter);
      if (found) return found;
      path.pop();
    }
    return null;
  };
  for (const node of game.level.nodes) {
    if (node.letter !== target[0] || !isValidStart(game, node.id)) continue;
    const found = walk([node.id], node.letter);
    if (found) return found;
  }
  return fallback;
}

/** Play a whole word through the rules (trace it, then detonate it). */
export function playWord(game, word) {
  const path = findPathForWord(game, word);
  if (!path) return null;
  game.trace = path;
  return detonate(game);
}

/** Trace a word without detonating (staged mid-move screenshots). */
export function traceWordPath(game, word) {
  const path = findPathForWord(game, word);
  if (!path) return false;
  game.trace = path;
  describeTrace(game);
  return true;
}
