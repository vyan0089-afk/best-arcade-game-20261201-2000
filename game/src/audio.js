// BENTUK! v2 — procedural music + SFX (WebAudio synth only, no audio files).
// Music: a small chiptune loop. Bass plays a minor-key root pattern, the lead
// arpeggiates the pentatonic scale, a hat ticks every eighth note. Tempo rises
// with the wave so the music itself tells you the pressure is rising.

const NOTE = {
  A2: 110.0, C3: 130.81, D3: 146.83, E3: 164.81, G3: 196.0,
  A3: 220.0, C4: 261.63, D4: 293.66, E4: 329.63, G4: 392.0,
  A4: 440.0, C5: 523.25, E5: 659.25, G5: 783.99, A5: 880.0,
};

// 8-step bass roots (A minor) and 16-step lead arpeggio, one bar each.
const BASS = ['A2', 'A2', 'C3', 'A2', 'E3', 'E3', 'D3', 'G3'];
const LEAD = ['A4', 'C5', 'E5', 'A5', 'G5', 'E5', 'C5', 'E4',
  'A4', 'C5', 'E5', 'G5', 'A5', 'G5', 'E5', 'C5'];

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.muted = false;
    this.musicOn = false;
    this.wave = 1;
    this._step = 0;
    this._nextTime = 0;
    this._timer = null;
  }

  // Must be called from a user gesture (Enter / click / key).
  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return true;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.55;
      this.master.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.34;
      this.musicGain.connect(this.master);
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.9;
      this.sfxGain.connect(this.master);
      return true;
    } catch {
      return false;
    }
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : 0.55;
  }

  setWave(w) {
    this.wave = w;
  }

  startMusic() {
    if (!this.ensure() || this.musicOn) return;
    this.musicOn = true;
    this._step = 0;
    this._nextTime = this.ctx.currentTime + 0.05;
    this._timer = setInterval(() => this._schedule(), 80);
  }

  stopMusic() {
    this.musicOn = false;
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
  }

  _tempo() {
    return Math.min(112 + (this.wave - 1) * 5, 160);
  }

  _schedule() {
    if (!this.musicOn || !this.ctx) return;
    const spb = 60 / this._tempo(); // seconds per beat
    const eighth = spb / 2;
    while (this._nextTime < this.ctx.currentTime + 0.25) {
      const step = this._step;
      const t = this._nextTime;
      // Bass on every step (eighth notes), lead on every step, hat on off-steps.
      this._tone(NOTE[BASS[step % 8]], t, eighth * 0.95, 'triangle', 0.5, this.musicGain);
      if (step % 2 === 0) {
        this._tone(NOTE[LEAD[step % 16]], t, eighth * 0.9, 'square', 0.16, this.musicGain);
      } else {
        this._hat(t, 0.05);
      }
      this._step += 1;
      this._nextTime += eighth;
    }
  }

  _tone(freq, when, dur, type, vol, dest) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(vol, when);
    g.gain.exponentialRampToValueAtTime(0.001, when + dur);
    osc.connect(g);
    g.connect(dest || this.sfxGain);
    osc.start(when);
    osc.stop(when + dur + 0.02);
  }

  _sweep(f0, f1, dur, type, vol) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(f1, 1), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  _noise(dur, vol, freq) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq || 1200;
    const g = this.ctx.createGain();
    g.gain.value = vol;
    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    src.start(t);
  }

  _hat(when, dur) {
    if (!this.ctx) return;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6000;
    const g = this.ctx.createGain();
    g.gain.value = 0.12;
    src.connect(filter);
    filter.connect(g);
    g.connect(this.musicGain);
    src.start(when);
  }

  // ---- SFX (each is a tiny synth gesture) ----
  sfx(name) {
    if (!this.ensure() || this.muted) return;
    switch (name) {
      case 'morph': this._sweep(300, 720, 0.09, 'sine', 0.35); break;
      case 'kill': this._tone(880, this.ctx.currentTime, 0.08, 'square', 0.25); this._noise(0.08, 0.3, 2400); break;
      case 'dash': this._noise(0.14, 0.35, 900); break;
      case 'hurt': this._sweep(220, 55, 0.3, 'sawtooth', 0.4); break;
      case 'bounce': this._tone(180, this.ctx.currentTime, 0.07, 'triangle', 0.3); break;
      case 'golden': [1318, 1568, 2093].forEach((f, i) => this._tone(f, this.ctx.currentTime + i * 0.05, 0.12, 'sine', 0.3)); break;
      case 'powerup': [523, 659, 784, 1046].forEach((f, i) => this._tone(f, this.ctx.currentTime + i * 0.06, 0.14, 'triangle', 0.3)); break;
      case 'waveclear': [392, 523, 659, 784].forEach((f, i) => this._tone(f, this.ctx.currentTime + i * 0.09, 0.2, 'square', 0.22)); break;
      case 'boss': this._sweep(90, 45, 0.5, 'sawtooth', 0.5); break;
      case 'gameover': [392, 330, 262, 196].forEach((f, i) => this._tone(f, this.ctx.currentTime + i * 0.16, 0.22, 'triangle', 0.3)); break;
      case 'upgrade': [659, 880].forEach((f, i) => this._tone(f, this.ctx.currentTime + i * 0.07, 0.12, 'sine', 0.3)); break;
      case 'click': this._tone(660, this.ctx.currentTime, 0.05, 'square', 0.2); break;
      default: break;
    }
  }
}
