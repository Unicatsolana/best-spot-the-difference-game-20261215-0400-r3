// Tiny WebAudio feedback: chimes, thuds and fanfares, all synthesized.
// No audio files; every sound is oscillators and an envelope.
let context = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type, gainPeak, slideTo = null) {
  if (muted) return;
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + length);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

export function soundFound(combo = 0) {
  const base = 660 * Math.pow(2, Math.min(combo, 8) / 12);
  tone(base, 0, 0.16, 'sine', 0.16);
  tone(base * 1.5, 0.07, 0.24, 'sine', 0.14);
  if (combo >= 2) tone(base * 2, 0.14, 0.2, 'sine', 0.1);
}

export function soundWrong() {
  tone(160, 0, 0.2, 'triangle', 0.18, 110);
  tone(112, 0.05, 0.24, 'triangle', 0.13, 84);
}

export function soundHint(level = 1) {
  tone(880, 0, 0.12, 'sine', 0.08);
  tone(level === 2 ? 1318 : 1046, 0.09, 0.18, 'sine', 0.08);
}

export function soundClear() {
  [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.11, 0.32, 'sine', 0.14));
}

export function soundFanfare() {
  [523, 659, 784, 1046, 784, 1046, 1318].forEach((freq, i) =>
    tone(freq, i * 0.14, 0.4, 'triangle', 0.15));
  tone(262, 0, 1.1, 'sine', 0.08);
}

export function soundTimeUp() {
  [392, 330, 262].forEach((freq, i) => tone(freq, i * 0.16, 0.32, 'triangle', 0.13));
}

export function soundTick() {
  tone(1180, 0, 0.06, 'square', 0.035);
}
