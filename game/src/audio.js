// Tiny synthesized chimes — no audio files, no network. The context is
// created on the first user gesture, as browsers require.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(0, at);
  amp.gain.linearRampToValueAtTime(gain, at + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + dur + 0.05);
}

export function play(name) {
  if (muted) return;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
  } catch {
    return;
  }
  const t = ctx.currentTime;
  if (name === 'find') {
    tone(880, t, 0.35);
    tone(1318, t + 0.07, 0.45);
  } else if (name === 'wrong') {
    tone(196, t, 0.28, 'triangle', 0.2);
    tone(147, t + 0.08, 0.34, 'triangle', 0.18);
  } else if (name === 'hint') {
    tone(1046, t, 0.3, 'sine', 0.1);
    tone(1568, t + 0.1, 0.4, 'sine', 0.08);
  } else if (name === 'clear') {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, t + i * 0.11, 0.55));
  } else if (name === 'over') {
    [392, 330, 262].forEach((f, i) => tone(f, t + i * 0.16, 0.5, 'triangle', 0.16));
  } else if (name === 'click') {
    tone(660, t, 0.12, 'sine', 0.06);
  }
}
