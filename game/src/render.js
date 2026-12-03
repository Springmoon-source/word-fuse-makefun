// render.js — draws the WORD FUSE board (SVG wires and letter nodes) and
// the side panels from engine state. One render(state) entry point; the
// board is rebuilt each frame of play so what the screenshot shows is
// always exactly what the rules say.
import { LETTER_VALUE, isPlayableWord, wordCharge } from './dictionary.js';
import { CORE_POS, SOURCE_POS } from './levels.js';
import {
  burnsGateLink, canDetonate, gatePowered, legalNextNodes, starsFor,
  traceWord, viableNextNodes,
} from './engine.js';

const $ = (id) => document.getElementById(id);

function nodeRadius(level) {
  return level.cols >= 7 ? 28 : level.cols === 6 ? 30 : 32;
}

function wireClass(game, edge) {
  const live = (id) => id === 'source' || game.powered.has(id);
  const traced = new Set(game.trace);
  const classes = ['wire'];
  if (edge.kind === 'gate') classes.push('gate-wire');
  if (traced.has(edge.a) && traced.has(edge.b)) classes.push('trace');
  else if (live(edge.a) && live(edge.b)) classes.push('live');
  else if (edge.kind === 'source' && live(edge.b)) classes.push('live');
  return classes.join(' ');
}

function nodeClass(game, node, legal, viable) {
  const classes = ['node'];
  if (node.entry) classes.push('entry');
  if (node.gate) classes.push('gate');
  if (node.feeder) classes.push('feeder');
  if (game.powered.has(node.id)) classes.push('live');
  if (game.trace.includes(node.id)) classes.push('traced');
  if (game.hintPath.includes(node.id)) classes.push('hinting');
  if (legal.has(node.id) && !game.powered.has(node.id)) classes.push('frontier');
  if (viable.has(node.id)) classes.push('viable');
  return classes.join(' ');
}

export function renderBoard(game) {
  const level = game.level;
  const radius = nodeRadius(level);
  const legal = new Set(legalNextNodes(game));
  const viable = new Set(viableNextNodes(game));
  const pos = (id) => {
    if (id === 'source') return SOURCE_POS;
    if (id === 'core') return CORE_POS;
    return level.byId.get(id);
  };
  let svg = '';
  // Wires first, under the nodes.
  for (const edge of level.edges) {
    const a = pos(edge.a);
    const b = pos(edge.b);
    svg += `<line class="${wireClass(game, edge)}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`;
  }
  // Source and core.
  const awake = game.status === 'won';
  svg += `<circle class="source-core" cx="${SOURCE_POS.x}" cy="${SOURCE_POS.y}" r="36"/>`;
  svg += `<text class="core-bolt" x="${SOURCE_POS.x}" y="${SOURCE_POS.y}">&#9889;</text>`;
  svg += `<text class="core-label" x="${SOURCE_POS.x}" y="${SOURCE_POS.y + 58}">SOURCE</text>`;
  svg += `<circle class="target-core${awake ? ' awake' : ''}" cx="${CORE_POS.x}" cy="${CORE_POS.y}" r="38"/>`;
  svg += `<text class="core-bolt" x="${CORE_POS.x}" y="${CORE_POS.y}">&#9889;</text>`;
  svg += `<text class="core-label" x="${CORE_POS.x}" y="${CORE_POS.y + 60}">CORE</text>`;
  // Letter nodes.
  for (const node of level.nodes) {
    const order = game.trace.indexOf(node.id);
    svg += `<g class="${nodeClass(game, node, legal, viable)}" data-node="${node.id}">`;
    svg += `<circle class="body" cx="${node.x}" cy="${node.y}" r="${radius}"/>`;
    svg += `<text class="letter" x="${node.x}" y="${node.y - 3}">${node.letter}</text>`;
    svg += `<text class="value" x="${node.x}" y="${node.y + radius - 7}">${LETTER_VALUE[node.letter]}</text>`;
    if (order >= 0) {
      svg += `<circle class="order-bg" cx="${node.x + radius - 4}" cy="${node.y - radius + 4}" r="12"/>`;
      svg += `<text class="order" x="${node.x + radius - 4}" y="${node.y - radius + 4}">${order + 1}</text>`;
    }
    svg += '</g>';
  }
  $('board').innerHTML = svg;
}

export function renderPanels(game, bestStars) {
  const level = game.level;
  $('level-name').textContent = level.name;
  $('level-goal').innerHTML =
    `Power the gold gate <b>${level.gateLetter}</b> and bank <b>${level.chargeTarget} charge</b> ` +
    `in ${level.maxMoves} moves (par ${level.par}).`;
  $('stat-circuit').textContent = `${game.levelIndex + 1} / 3`;
  $('stat-moves').textContent = `${game.moves} / ${level.maxMoves}`;
  $('stat-charge').textContent = String(game.charge);
  $('stat-score').textContent = String(game.score);

  let pips = '';
  for (let i = 0; i < level.maxMoves; i++) {
    pips += `<span class="pip${i < game.moves ? ' spent' : ''}"></span>`;
  }
  $('move-pips').innerHTML = pips;

  const feedback = $('feedback');
  feedback.textContent = game.feedback.text;
  feedback.className = game.feedback.kind || '';

  // Word tray.
  const word = traceWord(game);
  const tray = $('word-tray');
  if (word) {
    tray.innerHTML = [...word]
      .map((letter) => `<span class="tile">${letter}</span>`)
      .join('');
  } else {
    tray.innerHTML = '<span class="tile ghost">?</span>'.repeat(4);
  }
  const verdict = $('word-verdict');
  if (!word) {
    verdict.textContent = 'trace letters…';
    verdict.className = '';
  } else if (burnsGateLink(game)) {
    verdict.textContent = `${word} — add the gold ${game.level.gateLetter}!`;
    verdict.className = 'no';
  } else if (isPlayableWord(word, game.usedWords)) {
    verdict.textContent = `${word} = ${wordCharge(word)} charge ✓`;
    verdict.className = 'ok';
  } else if (word.length < 3) {
    verdict.textContent = `${word} — needs ${3 - word.length} more`;
    verdict.className = '';
  } else {
    verdict.textContent = `${word} — not a bank word`;
    verdict.className = 'no';
  }

  const pct = Math.min(100, Math.round((game.charge / level.chargeTarget) * 100));
  $('charge-fill').style.width = `${pct}%`;
  $('charge-text').textContent =
    `${game.charge} / ${level.chargeTarget} charge${gatePowered(game) ? ' · GATE LIVE' : ''}`;

  $('btn-detonate').disabled = !canDetonate(game);
  $('btn-clear').disabled = game.trace.length === 0;
  $('btn-rewind').disabled = game.history.length === 0;
  $('btn-hint').disabled = game.status !== 'playing';

  const used = $('used-words');
  if (game.detonated.length === 0) {
    used.innerHTML = '<span class="empty">No words yet. The fuse is cold.</span>';
  } else {
    used.innerHTML = game.detonated
      .map((d) => `<span class="chip">${d.word} <small>+${d.charge}</small></span>`)
      .join('');
  }

  $('level-tabs').innerHTML = [0, 1, 2].map((i) => {
    const stars = bestStars[i] || 0;
    const starText = '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars);
    return `<button type="button" class="level-tab${i === game.levelIndex ? ' active' : ''}" data-level="${i}">` +
      `Circuit ${i + 1}<span class="tab-stars">${starText}</span></button>`;
  }).join('');
}

export function renderOverlay(game) {
  const overlay = $('overlay');
  if (game.status === 'playing') {
    overlay.className = 'hidden';
    overlay.innerHTML = '';
    return;
  }
  const won = game.status === 'won';
  const stars = starsFor(game);
  const starHtml = [1, 2, 3]
    .map((i) => `<span class="${i <= stars ? '' : 'off'}">★</span>`)
    .join('');
  const words = game.detonated.map((d) => d.word).join(' → ') || 'no words';
  const isLast = game.levelIndex >= 2;
  overlay.className = '';
  overlay.innerHTML = `
    <div class="overlay-card">
      <h2>${won ? '⚡ CORE AWAKE!' : 'CIRCUIT DEAD'}</h2>
      ${won ? `<div class="stars">${starHtml}</div>` : ''}
      <p>${game.level.shortName} ${won ? 'complete' : 'failed'} in ${game.moves} moves · ` +
        `${game.charge} charge · score ${game.score}</p>
      <p class="sub">${words}</p>
      <p class="sub">${won
        ? (isLast ? 'All three circuits awake. Replay for three stars everywhere!' : 'The next circuit is already humming.')
        : 'Rewind a detonation, or restart and route longer words.'}</p>
      <div class="btn-row">
        ${won && !isLast ? '<button type="button" class="primary" data-action="next">Next circuit →</button>' : ''}
        <button type="button" data-action="replay">Replay circuit</button>
        ${!won ? '<button type="button" data-action="rewind">Rewind one move</button>' : ''}
      </div>
    </div>`;
}

/** Spark burst at each detonated node (screen-space, over the board). */
export function spawnSparks(game, nodeIds, frozen) {
  const wrap = $('board-wrap');
  const layer = $('sparks');
  const rect = wrap.getBoundingClientRect();
  const scaleX = rect.width / 860;
  const scaleY = rect.height / 472;
  for (const id of nodeIds) {
    const node = game.level.byId.get(id);
    if (!node) continue;
    for (let i = 0; i < (frozen ? 5 : 9); i++) {
      const spark = document.createElement('span');
      spark.className = 'spark';
      const angle = (i / 9) * Math.PI * 2 + (frozen ? 0.4 : Math.random());
      const dist = frozen ? 34 + i * 7 : 30 + Math.random() * 55;
      spark.style.left = `${node.x * scaleX}px`;
      spark.style.top = `${(node.y - 28) * scaleY}px`;
      spark.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      spark.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
      if (frozen) {
        spark.style.transform = `translate(${Math.cos(angle) * dist * 0.7}px, ${Math.sin(angle) * dist * 0.7}px)`;
      }
      layer.appendChild(spark);
      if (!frozen) setTimeout(() => spark.remove(), 850);
    }
  }
}

export function clearSparks() {
  $('sparks').innerHTML = '';
}

export function renderAll(game, bestStars) {
  renderBoard(game);
  renderPanels(game, bestStars);
  renderOverlay(game);
}
