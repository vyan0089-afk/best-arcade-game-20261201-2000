// BENTUK! — musuh: tipe, gerak, pola spawn gelombang, boss, musuh emas.
import { ARENA, ENEMY, FORMS, speedScale, spawnInterval, waveCount } from './config.js';

let nextId = 1;

export class Enemy {
  constructor(form, x, y, opts = {}) {
    this.id = nextId++;
    this.form = form;
    this.kind = opts.kind || 'normal'; // normal | boss | golden
    this.x = x;
    this.y = y;
    this.hp = this.kind === 'boss' ? ENEMY.boss.hp : 1;
    this.radius = this.kind === 'boss' ? ENEMY.boss.radius : this.kind === 'golden' ? ENEMY.golden.radius : ENEMY[form].radius;
    this.baseSpeed = this.kind === 'boss' ? ENEMY.boss.speed : this.kind === 'golden' ? ENEMY.golden.speed : ENEMY[form].speed;
    this.speed = this.baseSpeed;
    this.wobble = Math.random() * Math.PI * 2;
    this.wobbleSpeed = 2 + Math.random() * 2;
    this.cycleTimer = 0; // boss/emas: ganti bentuk berkala
    this.cyclePeriod = this.kind === 'boss' ? 2.0 : 0.8;
    this.flash = 0; // 0..1, menyala sebelum ganti bentuk
    this.age = 0;
    this.life = this.kind === 'golden' ? 6 : Infinity; // emas kabur setelah 6 detik
    this.dead = false;
  }

  update(dt, player, wave) {
    this.age += dt;
    if (this.kind === 'golden') this.life -= dt;
    const s = this.speed * speedScale(wave);
    const dx = player.x - this.x;
    const dy = player.y - this.y;
    const d = Math.hypot(dx, dy) || 1;
    let vx = (dx / d) * s;
    let vy = (dy / d) * s;
    if (this.form === 'scissors') {
      // Gunting: cepat, zig-zag tegak lurus arah kejar.
      const w = Math.sin(this.age * this.wobbleSpeed + this.wobble) * 0.9;
      vx += (-dy / d) * s * w;
      vy += (dx / d) * s * w;
    } else if (this.form === 'paper') {
      // Kertas: melayang, sedikit mengejar, bergoyang lebar.
      const w = Math.sin(this.age * 1.4 + this.wobble) * 0.7;
      vx = (dx / d) * s * 0.7 + (-dy / d) * s * w;
      vy = (dy / d) * s * 0.7 + (dx / d) * s * w;
    }
    this.x += vx * dt;
    this.y += vy * dt;
    // Tetap di dalam arena (musuh tidak keluar layar).
    this.x = Math.max(ARENA.x + this.radius, Math.min(ARENA.x + ARENA.w - this.radius, this.x));
    this.y = Math.max(ARENA.y + this.radius, Math.min(ARENA.y + ARENA.h - this.radius, this.y));
    if (this.kind === 'boss' || this.kind === 'golden') {
      this.cycleTimer += dt;
      const remain = this.cyclePeriod - this.cycleTimer;
      this.flash = remain < 0.4 ? 1 - remain / 0.4 : 0;
      if (this.cycleTimer >= this.cyclePeriod) {
        this.cycleTimer = 0;
        const i = FORMS.indexOf(this.form);
        this.form = FORMS[(i + 1) % FORMS.length];
      }
    }
    if (this.kind === 'golden' && this.life <= 0) this.dead = true;
  }
}

// Titik spawn di tepi arena, minimal 140px dari pemain.
export function spawnPosition(player) {
  for (let tries = 0; tries < 12; tries++) {
    const edge = Math.floor(Math.random() * 4);
    let x;
    let y;
    if (edge === 0) {
      x = ARENA.x + Math.random() * ARENA.w;
      y = ARENA.y + 8;
    } else if (edge === 1) {
      x = ARENA.x + Math.random() * ARENA.w;
      y = ARENA.y + ARENA.h - 8;
    } else if (edge === 2) {
      x = ARENA.x + 8;
      y = ARENA.y + Math.random() * ARENA.h;
    } else {
      x = ARENA.x + ARENA.w - 8;
      y = ARENA.y + Math.random() * ARENA.h;
    }
    if (Math.hypot(x - player.x, y - player.y) >= 140) return { x, y };
  }
  return { x: ARENA.x + ARENA.w / 2, y: ARENA.y + 8 };
}

// Antrean spawn satu gelombang: pola yang terbaca (garis, cincin, aliran).
// Mengembalikan daftar { form, at } — detik relatif sejak gelombang mulai.
export function buildWaveQueue(n, player) {
  const count = waveCount(n);
  const interval = spawnInterval(n);
  const queue = [];
  const isBossWave = n % 5 === 0;
  const pool = n === 1 ? ['rock'] : n === 2 ? ['rock', 'paper'] : FORMS;
  let t = 0.5;
  if (isBossWave) {
    // Boss di tengah + 6 pengawal.
    queue.push({ form: 'rock', at: 0.5, boss: true });
    for (let i = 0; i < 6; i++) {
      queue.push({ form: pool[i % pool.length], at: 1.2 + i * 0.7 });
    }
    return queue;
  }
  const pattern = n % 3;
  for (let i = 0; i < count; i++) {
    let form;
    if (pattern === 0) {
      // Garis: satu jenis per kelompok 3.
      form = pool[Math.floor(i / 3) % pool.length];
    } else if (pattern === 1) {
      // Cincin: jenis berselang-seling.
      form = pool[i % pool.length];
    } else {
      // Aliran: acak.
      form = pool[Math.floor(Math.random() * pool.length)];
    }
    queue.push({ form, at: t });
    t += interval * (0.7 + Math.random() * 0.6);
  }
  return queue;
}

export function spawnFromQueue(entry, player) {
  const p = spawnPosition(player);
  if (entry.boss) return new Enemy('rock', ARENA.x + ARENA.w / 2, ARENA.y + 60, { kind: 'boss' });
  return new Enemy(entry.form, p.x, p.y);
}
