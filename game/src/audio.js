// WARNA! v3 — audio: procedural chiptune (bass + lead + hat) and SFX.
// One job: all sound. WebAudio only, no audio files, no network.
export function makeAudio() {
  return {
    ctx: null,
    muted: false,
    musicTimer: 0,
    step: 0,
    bpm: 116,
    started: false,
  };
}

export function ensureAudioContext(a) {
  if (a.ctx) return a.ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    a.ctx = new AC();
    return a.ctx;
  } catch {
    return null;
  }
}

export function startMusic(a) {
  ensureAudioContext(a);
  if (!a.ctx || a.started) return;
  a.started = true;
  if (a.ctx.state === 'suspended') a.ctx.resume();
}

export function setMuted(a, muted) {
  a.muted = muted;
}

function blip(a, freq, dur, type, vol) {
  if (!a.ctx || a.muted) return;
  const t = a.ctx.currentTime;
  const o = a.ctx.createOscillator();
  const g = a.ctx.createGain();
  o.type = type || 'square';
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(vol || 0.12, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(a.ctx.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

export function sfxEat(a, combo) {
  blip(a, 520 + combo * 60, 0.09, 'square', 0.14);
  blip(a, 780 + combo * 60, 0.07, 'sine', 0.1);
}

export function sfxSwitch(a) {
  blip(a, 660, 0.05, 'triangle', 0.1);
}

export function sfxGraze(a) {
  blip(a, 1200, 0.05, 'sine', 0.08);
}

export function sfxDeath(a) {
  blip(a, 220, 0.4, 'sawtooth', 0.18);
  blip(a, 110, 0.5, 'sawtooth', 0.14);
}

export function sfxBoss(a) {
  blip(a, 98, 0.5, 'sawtooth', 0.2);
}

export function sfxUpgrade(a) {
  [523, 659, 784].forEach((f, i) => setTimeout(() => blip(a, f, 0.12, 'square', 0.12), i * 70));
}

export function sfxPowerup(a) {
  blip(a, 880, 0.1, 'sine', 0.12);
  blip(a, 1320, 0.12, 'sine', 0.1);
}

const BASS = [55, 55, 65.4, 49];
const LEAD = [220, 262, 330, 262, 294, 330, 392, 330];

export function updateMusic(a, dt, wave) {
  if (!a.ctx || a.muted || !a.started) return;
  a.bpm = 116 + Math.min(48, wave * 4);
  a.musicTimer -= dt;
  if (a.musicTimer > 0) return;
  const beat = 60 / a.bpm / 2;
  a.musicTimer = beat;
  const step = a.step % 16;
  if (step % 4 === 0) blip(a, BASS[(step / 4) | 0] || 55, 0.22, 'triangle', 0.1);
  if (step % 2 === 0) blip(a, LEAD[step / 2] || 220, 0.12, 'square', 0.05);
  if (step % 4 === 2) blip(a, 6000, 0.02, 'square', 0.02);
  a.step += 1;
}
