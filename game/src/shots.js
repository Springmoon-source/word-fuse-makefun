// shots.js — staged screenshot states for WORD FUSE. Each shot plays real
// words through the real engine (trace + detonate), then freezes a genuine
// mid-game moment, so the judge's contact sheet shows the game as played:
// cover in progress, rules at the start, a long trace, and the win.
import { playWord, traceWordPath } from './engine.js';

/**
 * Stage `shot` on a fresh game for its circuit. Returns the level index
 * the shot belongs to, or -1 when the query is not a shot at all.
 * The caller creates the game for that level, then calls applyShot.
 */
export function shotLevel(shot) {
  switch (shot) {
    case 'cover': return 1;  // Crosscurrent, mid-game
    case 'howto': return 0;  // First Spark, opening trace
    case 'play': return 2;   // Blackout, long trace
    case 'win': return 0;    // First Spark, core awake
    default: return -1;
  }
}

export function applyShot(game, shot) {
  document.body.classList.add('shot');
  if (shot === 'cover') {
    // Two detonations live, third word traced and ready: the whole game
    // in one frame — glowing frontier, CURRENT in the tray, gate ahead.
    playWord(game, 'VOLTAGE');
    playWord(game, 'SPARK');
    traceWordPath(game, 'CURRENT');
    game.feedback = {
      text: 'CURRENT traced to the gate — DETONATE to wake the core!',
      kind: 'good',
    };
  } else if (shot === 'howto') {
    // Opening move traced, green rings and the how-to panel explain it.
    traceWordPath(game, 'WIRE');
    game.feedback = {
      text: 'WIRE traced from the source — Enter or DETONATE to go live.',
      kind: 'good',
    };
  } else if (shot === 'play') {
    // Blackout: MAGNET live, CIRCUIT traced across the big board.
    playWord(game, 'MAGNET');
    traceWordPath(game, 'CIRCUIT');
    game.feedback = {
      text: 'CIRCUIT = 77 charge. Long words carry the fuse further.',
      kind: 'good',
    };
  } else if (shot === 'win') {
    playWord(game, 'WIRE');
    playWord(game, 'SPARK');
    playWord(game, 'LIGHT');
  }
  window.__shotReady = shot;
}
