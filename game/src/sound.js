// sound.js — tiny synthesized chimes (WebAudio, no audio files).
// The context is created on the first user gesture, as browsers require.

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

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function soundFound(combo = 0) {
  const base = 660 * Math.pow(2, Math.min(combo, 6) / 12);
  tone(base, 0, 0.22, 'sine', 0.14);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.12);
}

export function soundWrong() {
  tone(196, 0, 0.18, 'triangle', 0.1);
  tone(165, 0.09, 0.24, 'triangle', 0.1);
}

export function soundHint() {
  tone(880, 0, 0.16, 'sine', 0.08);
  tone(1175, 0.1, 0.22, 'sine', 0.08);
}

export function soundWin() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.42, 'sine', 0.13));
  tone(1319, 0.55, 0.6, 'sine', 0.1);
}

export function soundLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.34, 'triangle', 0.1));
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}
