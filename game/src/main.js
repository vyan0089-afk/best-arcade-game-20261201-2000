// BENTUK! — loop game, state machine, tabrakan, gelombang, skor.
// Satu tugas: menjalankan permainan dari judul sampai game over.
import { ARENA, BEATS, BEATEN_BY, FORM_COLOR, FORM_ID, PALETTE, TUNING, VIEW } from './config.js';
import { Input } from './input.js';
import { SoundBank } from './audio.js';
import { Player } from './player.js';
import { Enemy, buildWaveQueue, spawnFromQueue } from './enemies.js';
import { loadBest, saveBest } from './highscore.js';
import {
  drawBackground, drawBanner, drawEnemy, drawGameOver, drawHud,
  drawParticles, drawPaused, drawPlayer, drawPopups, drawTitle,
} from './render.js';

// Alasan kematian: bentuk pemain yang kalah selalu dibunuh oleh bentuk
// yang mengalahkannya (BATU oleh KERTAS, GUNTING oleh BATU, KERTAS oleh
// GUNTING) — jadi alasan dihitung dari bentuk pemain saja.
function deathReason(playerForm) {
  if (playerForm === 'rock') return 'KERTAS membungkus BATUmu!';
  if (playerForm === 'scissors') return 'BATU menghancurkan GUNTINGmu!';
  return 'GUNTING memotong KERTASmu!';
}

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.input = new Input(canvas);
    this.sounds = new SoundBank();
    this.player = new Player();
    this.state = 'title'; // title | playing | paused | gameover
    this.score = 0;
    this.best = loadBest();
    this.lives = TUNING.startLives;
    this.wave = 0;
    this.enemies = [];
    this.spawnQueue = [];
    this.waveTime = 0;
    this.chain = 0;
    this.comboMult = 1;
    this.particles = [];
    this.popups = [];
    this.trauma = 0;
    this.banner = null; // { text, sub, color, until }
    this.lastDeath = '';
    this.time = 0;
    this.goldenSpawnedThisWave = false;
    this.raf = 0;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width * dpr));
    const h = Math.max(180, Math.round(rect.height * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.scale = Math.min(this.canvas.width / VIEW.w, this.canvas.height / VIEW.h);
    this.offsetX = (this.canvas.width - VIEW.w * this.scale) / 2;
    this.offsetY = (this.canvas.height - VIEW.h * this.scale) / 2;
  }

  start() {
    this.player.reset();
    this.score = 0;
    this.lives = TUNING.startLives;
    this.chain = 0;
    this.comboMult = 1;
    this.enemies = [];
    this.particles = [];
    this.popups = [];
    this.trauma = 0;
    this.lastDeath = '';
    this.startWave(1);
    this.state = 'playing';
  }

  startWave(n) {
    this.wave = n;
    this.spawnQueue = buildWaveQueue(n, this.player);
    this.waveTime = 0;
    this.goldenSpawnedThisWave = false;
    // Undian sekali per gelombang (bukan per frame): mulai gelombang 2,
    // peluang 50% ada satu Koin Emas, muncul pada detik ke-6..10.
    this.goldenThisWave = n >= 2 && Math.random() < 0.5;
    this.goldenSpawnAt = 6 + Math.random() * 4;
    this.showBanner(`GELOMBANG ${n}`, n % 5 === 0 ? 'RAJA DATANG — hati-hati, tipenya berganti!' : '', PALETTE.ink, 1.8);
    if (n % 5 === 0) this.sounds.boss();
  }

  showBanner(text, sub, color, secs) {
    this.banner = { text, sub, color, until: this.time + secs };
  }

  addPopup(x, y, text, color, big = false) {
    this.popups.push({ x, y, text, color, big, life: 0.9, maxLife: 0.9 });
  }

  burst(x, y, color, count = 14) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 60 + Math.random() * 180;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        rot: Math.random() * Math.PI,
        size: 4 + Math.random() * 6,
        color,
        life: 0.5 + Math.random() * 0.3,
        maxLife: 0.8,
      });
    }
  }

  killEnemy(e, byPlayer) {
    e.dead = true;
    const base = e.kind === 'boss' ? TUNING.bossScore : e.kind === 'golden' ? TUNING.goldenScore : TUNING.killScore;
    const pts = base * this.comboMult;
    this.score += pts;
    this.addPopup(e.x, e.y - 18, `+${pts}`, e.kind === 'normal' ? PALETTE.ink : PALETTE.gold, e.kind !== 'normal');
    this.burst(e.x, e.y, FORM_COLOR[e.form], e.kind === 'boss' ? 40 : 14);
    if (e.kind === 'golden') this.sounds.golden();
    else if (e.kind === 'boss') this.sounds.boss();
    else this.sounds.kill();
    if (byPlayer) {
      this.chain += 1;
      const mult = Math.min(TUNING.comboMax, 1 + Math.floor(this.chain / TUNING.comboStep));
      if (mult > this.comboMult) {
        this.comboMult = mult;
        this.sounds.comboUp(mult);
        this.addPopup(this.player.x, this.player.y - 34, `KOMBO x${mult}!`, '#D9432F', true);
      }
    }
  }

  hurtPlayer() {
    if (this.player.invuln > 0 || this.state !== 'playing') return;
    this.lives -= 1;
    this.chain = 0;
    this.comboMult = 1;
    this.lastDeath = deathReason(this.player.form);
    this.trauma = 1;
    this.sounds.hurt();
    this.burst(this.player.x, this.player.y, '#D9432F', 22);
    this.player.invuln = TUNING.invulnAfterHit;
    if (this.lives <= 0) {
      this.gameOver();
    } else {
      this.showBanner(this.lastDeath, `Sisa nyawa: ${this.lives}`, '#D9432F', 1.4);
    }
  }

  gameOver() {
    this.state = 'gameover';
    this.sounds.gameOver();
    if (this.score > this.best) {
      this.best = this.score;
      saveBest(this.score);
    }
  }

  update(dt) {
    this.time += dt;
    // Partikel + popup selalu jalan (juga di judul).
    for (const pt of this.particles) {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= 0.96;
      pt.vy *= 0.96;
      pt.life -= dt;
    }
    this.particles = this.particles.filter((p) => p.life > 0);
    for (const p of this.popups) {
      p.y -= 34 * dt;
      p.life -= dt;
    }
    this.popups = this.popups.filter((p) => p.life > 0);
    this.trauma = Math.max(0, this.trauma - dt * 1.6);
    // Saat jeda, hanya P/Esc (lanjut) yang ditangani di sini — agar tepi
    // tekan terkonsumsi sekali dalam frame ini dan tidak langsung
    // menjeda lagi (R dari jeda sudah ditangani listener global).
    if (this.state === 'paused') {
      if (this.input.wasPressed('KeyP') || this.input.wasPressed('Escape')) {
        this.state = 'playing';
      }
      return;
    }
    if (this.state !== 'playing') return;

    // Morph (keyboard).
    const morphKeys = [
      ['Digit1', 'KeyJ', 'rock'],
      ['Digit2', 'KeyK', 'scissors'],
      ['Digit3', 'KeyL', 'paper'],
    ];
    for (const [code, alt, form] of morphKeys) {
      if (this.input.wasPressed(code) || this.input.wasPressed(alt)) {
        if (this.player.morphTo(form, this.time)) this.sounds.morph();
      }
    }
    // Morph (klik tombol di bilah bawah — geometri sama dengan render.js).
    if (this.input.mouse.clicked) {
      const { clickX, clickY } = this.input.mouse;
      const forms = ['rock', 'scissors', 'paper'];
      for (let i = 0; i < 3; i++) {
        const bx = 322 + i * 108;
        if (clickX >= bx && clickX <= bx + 102 && clickY >= 486 && clickY <= 530) {
          if (this.player.morphTo(forms[i], this.time)) this.sounds.morph();
        }
      }
    }
    // Dash.
    if (this.input.wasPressed('Space') && this.player.tryDash()) {
      this.burst(this.player.x, this.player.y, FORM_COLOR[this.player.form], 6);
    }
    // Pause / mute / restart.
    if (this.input.wasPressed('KeyP')) {
      this.state = 'paused';
      return;
    }
    if (this.input.wasPressed('KeyM')) {
      const m = this.sounds.toggleMute();
      this.showBanner(m ? 'SUARA MATI' : 'SUARA NYALA', '', PALETTE.ink, 0.8);
    }
    if (this.input.wasPressed('KeyR')) {
      this.start();
      return;
    }

    this.player.update(dt, this.input);
    this.waveTime += dt;

    // Spawn dari antrean.
    while (this.spawnQueue.length > 0 && this.spawnQueue[0].at <= this.waveTime) {
      const entry = this.spawnQueue.shift();
      this.enemies.push(spawnFromQueue(entry, this.player));
    }
    // Musuh emas: sekali per gelombang (undian sudah diputuskan di
    // startWave), muncul pada detik yang sudah ditentukan.
    if (!this.goldenSpawnedThisWave && this.goldenThisWave && this.waveTime >= this.goldenSpawnAt) {
      this.goldenSpawnedThisWave = true;
      const p = { x: ARENA.x + ARENA.w / 2, y: ARENA.y + 30 };
      const g = new Enemy('rock', p.x, p.y, { kind: 'golden' });
      this.enemies.push(g);
      this.sounds.golden();
      this.showBanner('KOIN EMAS!', '500 poin — tipenya berganti cepat!', PALETTE.gold, 1.4);
    }

    // Gerak musuh.
    for (const e of this.enemies) e.update(dt, this.player, this.wave);

    // Tabrakan pemain–musuh.
    const pr = 20;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const d = Math.hypot(e.x - this.player.x, e.y - this.player.y);
      if (d < e.radius + pr - 2) {
        if (BEATS[this.player.form] === e.form) {
          // Pemain mengalahkan musuh. Boss butuh 5 pukulan.
          if (e.kind === 'boss') {
            e.hp -= 1;
            this.burst(e.x, e.y, FORM_COLOR[e.form], 10);
            this.sounds.kill();
            this.addPopup(e.x, e.y - 30, `RAJA -1  (sisa ${e.hp})`, '#D9432F', true);
            // Dorong pemain menjauh sedikit.
            const push = 26;
            this.player.x += ((this.player.x - e.x) / (d || 1)) * push;
            this.player.y += ((this.player.y - e.y) / (d || 1)) * push;
            if (e.hp <= 0) this.killEnemy(e, true);
          } else {
            this.killEnemy(e, true);
          }
        } else if (this.player.form === e.form) {
          // Bentuk sama: mental, tidak ada yang mati.
          const push = 30;
          const nx = (e.x - this.player.x) / (d || 1);
          const ny = (e.y - this.player.y) / (d || 1);
          e.x += nx * push;
          e.y += ny * push;
          this.player.x -= nx * 8;
          this.player.y -= ny * 8;
        } else {
          // Musuh mengalahkan pemain — tapi hanya bila pemain tidak
          // kebal. Saat kebal, musuh mental (tidak mati gratis) supaya
          // sentuhan yang tertahan invuln tidak menghabiskan musuh.
          if (this.player.invuln > 0) {
            const push = 30;
            const nx = (e.x - this.player.x) / (d || 1);
            const ny = (e.y - this.player.y) / (d || 1);
            e.x += nx * push;
            e.y += ny * push;
          } else {
            e.dead = true;
            this.burst(e.x, e.y, FORM_COLOR[e.form], 10);
            this.hurtPlayer();
          }
        }
      }
    }
    this.enemies = this.enemies.filter((e) => !e.dead);

    // Gelombang selesai: antrean kosong + tidak ada musuh.
    if (this.spawnQueue.length === 0 && this.enemies.length === 0 && this.state === 'playing') {
      const bonus = TUNING.waveBonus * this.wave;
      this.score += bonus;
      this.sounds.waveClear();
      this.showBanner(`GELOMBANG ${this.wave} SELESAI!`, `Bonus +${bonus}`, '#0E7C7B', 1.8);
      this.startWave(this.wave + 1);
    }
  }

  render() {
    const ctx = this.ctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.setTransform(this.scale, 0, 0, this.scale, this.offsetX, this.offsetY);
    // Goyang layar saat kena hit.
    if (this.trauma > 0) {
      const s = this.trauma * this.trauma * 10;
      ctx.translate((Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
    }
    drawBackground(ctx, this.time);
    if (this.state === 'title') {
      drawTitle(ctx, this.best);
      return;
    }
    for (const e of this.enemies) drawEnemy(ctx, e);
    // Pemain tidak digambar saat game over (sudah mati — bayangannya
    // saja yang tertinggal akan membingungkan).
    if (this.state !== 'gameover') drawPlayer(ctx, this.player, this.time);
    drawParticles(ctx, this.particles);
    drawPopups(ctx, this.popups);
    drawHud(ctx, {
      score: this.score,
      lives: this.lives,
      wave: this.wave,
      best: this.best,
      comboMult: this.comboMult,
      player: this.player,
    });
    if (this.banner && this.time < this.banner.until) {
      drawBanner(ctx, this.banner.text, this.banner.sub, this.banner.color);
    }
    if (this.state === 'paused') drawPaused(ctx);
    if (this.state === 'gameover') drawGameOver(ctx, { score: this.score, wave: this.wave, best: this.best, lastDeath: this.lastDeath });
  }

  frame(now) {
    const dt = Math.min(0.05, (now - (this.lastNow || now)) / 1000 || 0);
    this.lastNow = now;
    this.update(dt);
    this.render();
    this.input.endFrame();
  }

  run() {
    const loop = (now) => {
      this.frame(now);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
}

function boot() {
  const canvas = document.getElementById('game');
  const status = document.getElementById('status');
  const game = new Game(canvas);
  game.run();
  // Input global (judul / game over).
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Enter' && game.state === 'title') {
      game.sounds.ensure();
      game.sounds.click();
      game.start();
    } else if ((e.code === 'KeyR') && (game.state === 'gameover' || game.state === 'paused')) {
      game.sounds.ensure();
      game.start();
    } else if (e.code === 'KeyM' && game.state === 'title') {
      game.sounds.toggleMute();
    }
  });
  canvas.addEventListener('mousedown', () => {
    game.sounds.ensure();
    if (game.state === 'title') game.start();
  });
  // Status untuk pembaca layar.
  setInterval(() => {
    if (status) {
      status.textContent = `BENTUK! Skor ${game.score}, nyawa ${game.lives}, gelombang ${game.wave}.`;
    }
  }, 2000);
  // Hook debug UNTUK PENGUJIAN OTOMATIS (screenshot + playtest): mengatur
  // keadaan yang bisa dicapai secara alami di dalam game, bukan mockup.
  window.__BENTUK__ = {
    game,
    state: () => game.state,
    score: () => game.score,
    lives: () => game.lives,
    wave: () => game.wave,
    enemies: () => game.enemies.length,
    start: () => game.start(),
    setForm: (f) => { game.player.form = f; game.player.morphCooldown = 0; },
    setLives: (n) => { game.lives = n; },
    setWave: (n) => { game.wave = n; },
    spawnEnemy: (form, x, y, kind) => {
      const e = new Enemy(form, x ?? 480, y ?? 250, kind ? { kind } : {});
      game.enemies.push(e);
      return e.id;
    },
    clearEnemies: () => { game.enemies = []; game.spawnQueue = []; },
    clearBanner: () => { game.banner = null; },
    teleport: (x, y) => { game.player.x = x; game.player.y = y; },
  };
}

boot();
