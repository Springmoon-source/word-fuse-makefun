// main.js — WORD FUSE entry point: wires mouse, touch-drag and keyboard
// input to the engine, keeps best stars, and stages screenshots when the
// URL asks for one (?shot=cover|howto|play|win).
import { LEVELS } from './levels.js';
import {
  clearTrace, createGame, detonate, extendTrace, legalNextNodes, popTrace,
  rewind, starsFor, traceWord, useHint, viableNextNodes,
} from './engine.js';
import { clearSparks, renderAll, spawnSparks } from './render.js';
import { isMuted, playDetonation, playLose, playReject, playTraceStep, playWin, toggleMute } from './audio.js';
import { applyShot, shotLevel } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const stagedLevel = shotLevel(shot);

let bestStars = loadBestStars();
let game = createGame(LEVELS[stagedLevel >= 0 ? stagedLevel : 0], stagedLevel >= 0 ? stagedLevel : 0);
if (stagedLevel >= 0) applyShot(game, shot);

function loadBestStars() {
  try {
    const raw = window.localStorage.getItem('word-fuse-best-stars');
    const parsed = raw ? JSON.parse(raw) : [];
    return [0, 1, 2].map((i) => Number(parsed[i]) || 0);
  } catch {
    return [0, 0, 0];
  }
}

function saveBestStars() {
  try {
    window.localStorage.setItem('word-fuse-best-stars', JSON.stringify(bestStars));
  } catch {
    // Private mode or file storage off: stars simply do not persist.
  }
}

function refresh() {
  renderAll(game, bestStars);
  document.getElementById('btn-sound').textContent = isMuted() ? '🔇' : '🔊';
}

function startLevel(index) {
  game = createGame(LEVELS[index], index);
  clearSparks();
  refresh();
}

function afterDetonation(result) {
  if (!result) {
    playReject();
    const card = document.getElementById('board-card');
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
    refresh();
    return;
  }
  playDetonation(result.word.length);
  spawnSparks(game, result.nodes, false);
  if (game.status === 'won') {
    playWin();
    const stars = starsFor(game);
    if (stars > bestStars[game.levelIndex]) {
      bestStars[game.levelIndex] = stars;
      saveBestStars();
    }
  } else if (game.status === 'lost') {
    playLose();
  }
  refresh();
}

function tryDetonate() {
  afterDetonation(detonate(game));
}

// --- mouse / touch: click or drag across letters to trace ---
let dragging = false;
const board = document.getElementById('board');

function nodeIdFromEvent(event) {
  const group = event.target.closest('[data-node]');
  return group ? group.getAttribute('data-node') : null;
}

board.addEventListener('pointerdown', (event) => {
  const nodeId = nodeIdFromEvent(event);
  if (!nodeId || game.status !== 'playing') return;
  dragging = true;
  if (extendTrace(game, nodeId)) playTraceStep(game.trace.length);
  refresh();
});
board.addEventListener('pointerover', (event) => {
  if (!dragging || game.status !== 'playing') return;
  const nodeId = nodeIdFromEvent(event);
  if (!nodeId || game.trace.includes(nodeId)) return;
  if (extendTrace(game, nodeId)) {
    playTraceStep(game.trace.length);
    refresh();
  }
});
window.addEventListener('pointerup', () => { dragging = false; });

// --- keyboard: type the word, Enter detonates ---
function typeLetter(letter) {
  const legal = legalNextNodes(game);
  const viable = new Set(viableNextNodes(game));
  const candidates = legal.filter(
    (id) => game.level.byId.get(id).letter === letter,
  );
  if (candidates.length === 0) {
    playReject();
    game.feedback = {
      text: `No wired ${letter} from here. Follow the wires from the frontier.`,
      kind: 'bad',
    };
    refresh();
    return;
  }
  // Prefer a letter that keeps a bank word alive, then the one furthest
  // toward the gate, so typing a real word traces it deterministically.
  candidates.sort((a, b) => {
    const viableDiff = Number(viable.has(b)) - Number(viable.has(a));
    if (viableDiff !== 0) return viableDiff;
    return game.level.byId.get(b).col - game.level.byId.get(a).col;
  });
  if (extendTrace(game, candidates[0])) playTraceStep(game.trace.length);
  refresh();
}

window.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const key = event.key;
  if (key === 'Enter') {
    event.preventDefault();
    if (game.status === 'playing') tryDetonate();
  } else if (key === 'Backspace') {
    event.preventDefault();
    popTrace(game);
    refresh();
  } else if (key === 'Escape') {
    clearTrace(game);
    refresh();
  } else if (key === '?') {
    useHint(game);
    refresh();
  } else if (/^[a-zA-Z]$/.test(key) && game.status === 'playing') {
    typeLetter(key.toUpperCase());
  }
});

// --- buttons and tabs (delegated, since panels re-render) ---
document.getElementById('btn-detonate').addEventListener('click', tryDetonate);
document.getElementById('btn-clear').addEventListener('click', () => {
  clearTrace(game);
  refresh();
});
document.getElementById('btn-hint').addEventListener('click', () => {
  useHint(game);
  refresh();
});
document.getElementById('btn-rewind').addEventListener('click', () => {
  rewind(game);
  clearSparks();
  refresh();
});
document.getElementById('btn-sound').addEventListener('click', () => {
  toggleMute();
  refresh();
});
document.getElementById('level-tabs').addEventListener('click', (event) => {
  const tab = event.target.closest('[data-level]');
  if (tab) startLevel(Number(tab.getAttribute('data-level')));
});
document.getElementById('overlay').addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.getAttribute('data-action');
  if (action === 'next') startLevel(Math.min(2, game.levelIndex + 1));
  else if (action === 'replay') startLevel(game.levelIndex);
  else if (action === 'rewind') {
    rewind(game);
    clearSparks();
    refresh();
  }
});

refresh();
if (stagedLevel >= 0 && game.lastDetonation) {
  spawnSparks(game, game.lastDetonation.nodes, true);
}
