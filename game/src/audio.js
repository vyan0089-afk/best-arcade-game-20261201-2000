// BENTUK! — suara synth WebAudio. Tanpa file audio, tanpa network.
// AudioContext dibuat/dilanjutkan pada gestur pertama pemain.
export class SoundBank {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (!this.ctx) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      } catch {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') void this.ctx.resume();
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  tone({ freq, freqEnd = null, dur = 0.1, type = 'sine', vol = 0.2, delay = 0 }) {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (freqEnd !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(1, freqEnd), t0 + dur);
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  morph() {
    this.tone({ freq: 300, freqEnd: 540, dur: 0.09, type: 'square', vol: 0.12 });
  }

  kill() {
    this.tone({ freq: 700, freqEnd: 180, dur: 0.09, type: 'triangle', vol: 0.22 });
  }

  hurt() {
    this.tone({ freq: 170, freqEnd: 55, dur: 0.28, type: 'sawtooth', vol: 0.25 });
  }

  waveClear() {
    [523, 659, 784].forEach((f, i) => this.tone({ freq: f, dur: 0.12, type: 'triangle', vol: 0.18, delay: i * 0.09 }));
  }

  comboUp(level) {
    const base = 520 + level * 90;
    this.tone({ freq: base, freqEnd: base * 1.5, dur: 0.1, type: 'sine', vol: 0.16 });
  }

  golden() {
    [880, 1108, 1318, 1760].forEach((f, i) => this.tone({ freq: f, dur: 0.08, type: 'sine', vol: 0.12, delay: i * 0.05 }));
  }

  boss() {
    this.tone({ freq: 90, freqEnd: 45, dur: 0.4, type: 'sawtooth', vol: 0.25 });
  }

  click() {
    this.tone({ freq: 900, dur: 0.04, type: 'square', vol: 0.08 });
  }

  gameOver() {
    [392, 311, 233, 175].forEach((f, i) => this.tone({ freq: f, dur: 0.18, type: 'triangle', vol: 0.18, delay: i * 0.13 }));
  }
}
