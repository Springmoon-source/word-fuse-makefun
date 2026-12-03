// audio.js — procedural WebAudio zaps for WORD FUSE. No audio files:
// every sound is an oscillator blip whose pitch climbs with the word,
// so a long detonation literally sounds bigger than a short one.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    ctx = new AudioCtor();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function blip(freq, start, dur, type, gain) {
  const audio = ensureContext();
  if (!audio || muted) return;
  const osc = audio.createOscillator();
  const amp = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audio.currentTime + start);
  amp.gain.setValueAtTime(gain, audio.currentTime + start);
  amp.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + start + dur);
  osc.connect(amp).connect(audio.destination);
  osc.start(audio.currentTime + start);
  osc.stop(audio.currentTime + start + dur + 0.02);
}

/** A letter joins the trace: pitch rises with trace length. */
export function playTraceStep(length) {
  blip(320 + length * 70, 0, 0.09, 'triangle', 0.12);
}

/** Detonation: a crackle arpeggio, one note per letter, then a thump. */
export function playDetonation(wordLength) {
  for (let i = 0; i < wordLength; i++) {
    blip(440 * Math.pow(1.122, i), i * 0.045, 0.16, 'sawtooth', 0.07);
  }
  blip(90, wordLength * 0.045, 0.35, 'sine', 0.28);
  blip(1320, wordLength * 0.045 + 0.05, 0.22, 'triangle', 0.1);
}

/** Rejected word: a low double buzz. */
export function playReject() {
  blip(150, 0, 0.14, 'square', 0.08);
  blip(118, 0.13, 0.2, 'square', 0.08);
}

/** Core awake: a bright major chord arpeggio. */
export function playWin() {
  [523, 659, 784, 1047, 1319].forEach((freq, i) => {
    blip(freq, i * 0.11, 0.5, 'triangle', 0.14);
  });
}

/** Circuit dead: a descending sigh. */
export function playLose() {
  [392, 330, 262, 196].forEach((freq, i) => {
    blip(freq, i * 0.16, 0.34, 'triangle', 0.12);
  });
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
