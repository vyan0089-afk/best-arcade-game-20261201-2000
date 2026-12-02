// BENTUK! v2 — bootstrap, state machine, loop, collisions, waves, scoring.
// States: title -> playing -> upgrade -> playing ... -> paused <-> playing,
// playing -> gameover. One RPS rule everywhere: your shape must BEAT the
// shape that touches you. Same shape bounces; losing shape costs a life
// (or a shield) and names the killer out loud.

import { VIEW_W, VIEW_H, ARENA, ROCK, SCISSORS, PAPER, SHAPE_NAMES, beats, LOSES_TO, themeForWave, TUNE, waveEnemyCount, waveSpeed } from './config.js';
import { AudioEngine } from './audio.js';
import { Input } from './input.js';
import { Player } from './player.js';
import { makeEnemy, updateEnemy, waveComposition, TYPES } from './enemies.js';
import { makePowerup, randomPowerup, updatePowerup, POWERUPS } from './powerups.js';
import { rollUpgrades, freshUpgrades } from './upgrades.js';
import { loadBest, saveBest } from './highscore.js';
import { render } from './render.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.width = VIEW_W;
  canvas.height = VIEW_H;
  canvas.style.width = `${Math.floor(VIEW_W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_H * scale)}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

const audio = new AudioEngine();

const game = {
  state: 'title',
  time: 0,
  score: 0,
  best: loadBest(),
  newBest: false,
  wave: 1,
  combo: 0,
  bestCombo: 0,
  comboTimer: 0,
  comboWindow: TUNE.comboWindow,
  comboCap: TUNE.comboCapBase,
  player: new Player(),
  upgrades: freshUpgrades(),
  enemies: [],
  orbs: [],
  powerups: [],
  particles: [],
  popups: [],
  banner: null,
  shake: 0,
  hitStop: 0,
  spawnQueue: [],
  spawnTimer: 0,
  goldenSpawned: false,
  goldenTimer: 0,
  waveTime: 0,
  bonusZone: null,
  upgradeChoices: [],
  upgradeHover: -1,
  deathReason: '',
  autopaused: false,
  muted: false,
  waveClearPending: false,
  debugHoldWave: false,
  statusEl: document.getElementById('status'),
};

function announce(text) {
  if (game.statusEl) game.statusEl.textContent = text;
}

function showBanner(text, sub, dur = 1.6) {
  game.banner = { text, sub: sub || '', t: dur, max: dur };
}

function burst(x, y, color, n = 14, speed = 260) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = speed * (0.4 + Math.random() * 0.8);
    game.particles.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
      life: 0.5 + Math.random() * 0.3, maxLife: 0.8,
      color, size: 4 + Math.random() * 6,
    });
  }
}

function popup(x, y, text, color, size = 22) {
  game.popups.push({ x, y, text, color, size, life: 0.9, maxLife: 0.9 });
}

function spawnPos() {
  // Spawn at an arena edge, away from the player.
  const side = Math.floor(Math.random() * 4);
  const m = 30;
  let x;
  let y;
  if (side === 0) { x = ARENA.x + m + Math.random() * (ARENA.w - 2 * m); y = ARENA.y + m; }
  else if (side === 1) { x = ARENA.x + m + Math.random() * (ARENA.w - 2 * m); y = ARENA.y + ARENA.h - m; }
  else if (side === 2) { x = ARENA.x + m; y = ARENA.y + m + Math.random() * (ARENA.h - 2 * m); }
  else { x = ARENA.x + ARENA.w - m; y = ARENA.y + m + Math.random() * (ARENA.h - 2 * m); }
  const d = Math.hypot(x - game.player.x, y - game.player.y);
  if (d < 220) {
    x = ARENA.x + ARENA.w - (x - ARENA.x);
    y = ARENA.y + ARENA.h - (y - ARENA.y);
  }
  return { x, y };
}

function buildWave(wave) {
  const comp = waveComposition(wave);
  const count = waveEnemyCount(wave);
  const queue = [];
  for (let i = 0; i < count; i++) {
    queue.push(comp[i % comp.length]);
  }
  // Boss wave: the last spawn is the boss (one boss, like v1).
  if (wave % 5 === 0) {
    queue[queue.length - 1] = TYPES.BOSS;
  }
  game.spawnQueue = queue;
  game.spawnTimer = 0.5;
  game.waveTime = 0;
  game.goldenSpawned = false;
  game.goldenTimer = 4 + Math.random() * 4;
  // Bonus zone every 3rd wave: a shrinking ring, kills inside score double.
  if (wave % 3 === 0) {
    game.bonusZone = {
      active: true,
      x: ARENA.x + ARENA.w / 2,
      y: ARENA.y + ARENA.h / 2,
      r: 190,
    };
  } else {
    game.bonusZone = null;
  }
  if (game.upgrades.shieldStart && !game.player.shield) game.player.shield = true;
  audio.setWave(wave);
  showBanner(`GELOMBANG ${wave}`, themeForWave(wave).name + (wave % 5 === 0 ? ' — RAJA DATANG!' : ''));
  announce(`Gelombang ${wave}, tema ${themeForWave(wave).name}`);
  if (wave % 5 === 0) audio.sfx('boss');
}

function startGame() {
  audio.ensure();
  audio.startMusic();
  game.state = 'playing';
  game.time = 0;
  game.score = 0;
  game.newBest = false;
  game.wave = 1;
  game.combo = 0;
  game.bestCombo = 0;
  game.comboTimer = 0;
  game.comboWindow = TUNE.comboWindow;
  game.comboCap = TUNE.comboCapBase;
  game.upgrades = freshUpgrades();
  game.player = new Player();
  game.player.applyUpgrades(game.upgrades);
  game.enemies = [];
  game.orbs = [];
  game.powerups = [];
  game.particles = [];
  game.popups = [];
  game.banner = null;
  game.shake = 0;
  game.hitStop = 0;
  game.deathReason = '';
  game.autopaused = false;
  buildWave(1);
  announce('Game dimulai. Bentukmu harus mengalahkan bentuk musuh.');
}

function gameOver(reason) {
  game.state = 'gameover';
  game.deathReason = reason;
  game.banner = null;
  game.newBest = saveBest(game.score);
  game.best = loadBest();
  audio.sfx('gameover');
  audio.stopMusic();
  announce(`Game over. ${reason} Skor akhir ${game.score}.`);
}

function hurtPlayer(killerShape, killerName) {
  const p = game.player;
  if (p.invulnerable) return;
  const res = p.hurt();
  game.combo = 0;
  game.comboTimer = 0;
  game.shake = 14;
  burst(p.x, p.y, '#e0393e', 18, 300);
  if (res === 'shield') {
    showBanner('PERISAI MENAHAN!', 'Perisaimu hancur, nyawa selamat', 1.2);
    audio.sfx('bounce');
    return;
  }
  const reasonVerbs = { [ROCK]: 'menghancurkan', [SCISSORS]: 'memotong', [PAPER]: 'membungkus' };
  const reason = `${SHAPE_NAMES[killerShape]} ${reasonVerbs[killerShape]} ${SHAPE_NAMES[p.shape]}mu!`;
  audio.sfx('hurt');
  showBanner(reason, `Sisa nyawa: ${p.lives}`, 1.4);
  announce(reason);
  if (p.lives <= 0) {
    gameOver(reason);
  }
}

function killEnemy(e, index, opts = {}) {
  const p = game.player;
  const inZone = game.bonusZone && game.bonusZone.active
    && Math.hypot(e.x - game.bonusZone.x, e.y - game.bonusZone.y) < game.bonusZone.r;
  game.combo = Math.min(game.combo + 1, game.comboCap);
  game.comboTimer = game.comboWindow;
  game.bestCombo = Math.max(game.bestCombo, game.combo);
  let pts = TUNE.killScore * game.combo;
  if (e.type === TYPES.GOLDEN) pts = TUNE.goldenScore;
  if (e.type === TYPES.BOSS) pts = TUNE.bossScore;
  if (inZone) pts *= 2;
  game.score += pts;
  popup(e.x, e.y - e.r - 8, `+${pts}`, inZone ? '#ffd94a' : '#f6ead2', e.type === TYPES.BOSS || e.type === TYPES.GOLDEN ? 30 : 22);
  burst(e.x, e.y, e.type === TYPES.GOLDEN ? '#ffd94a' : '#f2a541', e.type === TYPES.BOSS ? 30 : 14, 300);
  game.shake = Math.max(game.shake, Math.min(4 + game.combo, 10));
  game.hitStop = 0.045;
  audio.sfx(e.type === TYPES.GOLDEN ? 'golden' : 'kill');
  // Splitter: two fast minis. Boss: minis at half HP are handled on damage.
  if (e.type === TYPES.SPLITTER) {
    for (let i = 0; i < 2; i++) {
      const m = makeEnemy(TYPES.MINI, e.x + (i === 0 ? -14 : 14), e.y, game.wave);
      game.enemies.push(m);
    }
  }
  // Power-up drop.
  if (e.type === TYPES.GOLDEN || Math.random() < TUNE.powerupDropChance) {
    game.powerups.push(makePowerup(randomPowerup(), e.x, e.y));
  }
  game.enemies.splice(index, 1);
}

function damageBoss(e, index) {
  e.hp -= 1;
  game.combo = Math.min(game.combo + 1, game.comboCap);
  game.comboTimer = game.comboWindow;
  game.bestCombo = Math.max(game.bestCombo, game.combo);
  const pts = 50 * game.combo;
  game.score += pts;
  popup(e.x, e.y - e.r - 10, `+${pts}  RAJA ${e.hp}/6`, '#ffd94a', 24);
  burst(e.x, e.y, '#e0393e', 20, 320);
  game.shake = 10;
  game.hitStop = 0.05;
  audio.sfx('kill');
  // At half HP the boss summons 2 minis (once).
  if (e.hp === 3 && e.summonAtHalf) {
    e.summonAtHalf = false;
    for (let i = 0; i < 2; i++) {
      game.enemies.push(makeEnemy(TYPES.MINI, e.x + (i === 0 ? -60 : 60), e.y, game.wave));
    }
    showBanner('RAJA MEMANGGIL ANAK BUAH!', '', 1.2);
  }
  if (e.hp <= 0) {
    game.score += TUNE.bossScore;
    popup(e.x, e.y, `+${TUNE.bossScore} RAJA KALAH!`, '#ffd94a', 30);
    burst(e.x, e.y, '#ffd94a', 40, 380);
    audio.sfx('waveclear');
    game.enemies.splice(index, 1);
  } else {
    // Knock the player back a little so the duel does not chain instantly.
    game.player.invuln = Math.max(game.player.invuln, 0.6);
  }
}

function bounceApart(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d = Math.hypot(dx, dy) || 1;
  const push = 26;
  const nx = dx / d;
  const ny = dy / d;
  a.x -= nx * push * 0.5;
  a.y -= ny * push * 0.5;
  b.x += nx * push * 0.5;
  b.y += ny * push * 0.5;
  // Keep the player inside the arena.
  a.x = Math.max(ARENA.x + a.r, Math.min(ARENA.x + ARENA.w - a.r, a.x));
  a.y = Math.max(ARENA.y + a.r, Math.min(ARENA.y + ARENA.h - a.r, a.y));
}

function resolveTouch(e, index) {
  const p = game.player;
  const d = Math.hypot(e.x - p.x, e.y - p.y);
  if (d > e.r + p.r) return;
  if (p.invulnerable) {
    bounceApart(p, e);
    return;
  }
  if (beats(p.shape, e.shape)) {
    if (e.type === TYPES.BOSS) damageBoss(e, index);
    else killEnemy(e, index);
  } else if (p.shape === e.shape) {
    bounceApart(p, e);
    audio.sfx('bounce');
  } else {
    hurtPlayer(e.shape, e.type);
  }
}

function resolveOrb(o, index) {
  const p = game.player;
  const d = Math.hypot(o.x - p.x, o.y - p.y);
  if (d > o.r + p.r) return;
  if (p.invulnerable) {
    game.orbs.splice(index, 1);
    return;
  }
  if (beats(p.shape, o.shape)) {
    game.score += 5;
    popup(o.x, o.y, '+5', '#f6ead2', 18);
    burst(o.x, o.y, '#f2a541', 8, 200);
    audio.sfx('kill');
    game.orbs.splice(index, 1);
  } else if (p.shape === o.shape) {
    o.vx *= -1;
    o.vy *= -1;
    audio.sfx('bounce');
  } else {
    hurtPlayer(o.shape, 'orb');
    game.orbs.splice(index, 1);
  }
}

function applyPowerup(kind) {
  const p = game.player;
  const info = { shield: 'PERISAI!', heart: 'HATI +1!', magnet: 'MAGNET!', slow: 'JAM PASIR!', star: 'BINTANG KOMBO!' }[kind];
  audio.sfx('powerup');
  switch (kind) {
    case POWERUPS.SHIELD: p.shield = true; break;
    case POWERUPS.HEART:
      if (p.lives < p.maxLives) p.lives += 1;
      else game.score += 100;
      break;
    case POWERUPS.MAGNET: p.magnetTime = 8; break;
    case POWERUPS.SLOW: p.slowTime = 6; break;
    case POWERUPS.STAR:
      p.starTime = 10;
      game.combo = Math.min(game.combo + 1, game.comboCap);
      game.comboTimer = game.comboWindow;
      break;
    default: break;
  }
  popup(p.x, p.y - p.r - 14, info, '#ffd94a', 24);
  burst(p.x, p.y, '#ffd94a', 10, 200);
}

function waveCleared() {
  const bonus = TUNE.clearBonus * game.wave;
  game.score += bonus;
  audio.sfx('waveclear');
  game.upgradeChoices = rollUpgrades();
  game.upgradeHover = -1;
  game.state = 'upgrade';
  announce(`Gelombang ${game.wave} bersih, bonus ${bonus}. Pilih 1 peningkatan.`);
}

function chooseUpgrade(i) {
  const u = game.upgradeChoices[i];
  if (!u) return;
  u.apply(game.upgrades);
  if (game.upgrades.heal) {
    game.player.maxLives = game.upgrades.maxLives;
    game.player.lives = Math.min(game.player.maxLives, game.player.lives + game.upgrades.heal);
    game.upgrades.heal = 0;
  }
  game.player.applyUpgrades(game.upgrades);
  game.comboCap = game.upgrades.comboCap;
  game.comboWindow = game.upgrades.comboWindow;
  audio.sfx('upgrade');
  game.wave += 1;
  game.state = 'playing';
  buildWave(game.wave);
}

function updatePlaying(dt) {
  const p = game.player;
  game.time += dt;
  game.waveTime += dt;
  if (game.hitStop > 0) {
    game.hitStop -= dt;
    return; // freeze-frame on a kill: the punch of the hit-stop.
  }
  if (game.shake > 0) game.shake = Math.max(0, game.shake - dt * 30);
  if (game.banner) {
    game.banner.t -= dt;
    if (game.banner.t <= 0) game.banner = null;
  }
  // Combo timer.
  if (game.combo > 0) {
    game.comboTimer -= dt;
    if (game.comboTimer <= 0 && p.starTime <= 0) {
      game.combo = 0;
    }
  }
  // Slow-mo halves enemy speed.
  const slowMul = p.slowTime > 0 ? 0.5 : 1;
  // Bonus zone shrinks slowly.
  if (game.bonusZone && game.bonusZone.active) {
    game.bonusZone.r = Math.max(70, game.bonusZone.r - dt * 6);
  }
  // Spawning.
  if (game.spawnQueue.length > 0) {
    game.spawnTimer -= dt;
    if (game.spawnTimer <= 0) {
      game.spawnTimer = 0.7;
      const type = game.spawnQueue.shift();
      const pos = spawnPos();
      game.enemies.push(makeEnemy(type, pos.x, pos.y, game.wave));
    }
  }
  // Golden enemy: 35% of waves, appears seconds 4–8.
  if (!game.goldenSpawned && game.waveTime > game.goldenTimer) {
    game.goldenSpawned = true;
    if (Math.random() < TUNE.goldenChance) {
      const pos = spawnPos();
      game.enemies.push(makeEnemy(TYPES.GOLDEN, pos.x, pos.y, game.wave));
      showBanner('MUSUH EMAS! 500 poin!', 'Bentuknya berganti cepat — kejar!', 1.4);
      audio.sfx('golden');
    }
  }
  // Player movement: keys, or pointer drag steering.
  const mv = input.moveVector();
  let dx = mv.x;
  let dy = mv.y;
  if ((dx === 0 && dy === 0) && input.pointer.down) {
    const px = input.pointer.x - p.x;
    const py = input.pointer.y - p.y;
    const d = Math.hypot(px, py);
    if (d > 12) {
      dx = px / d;
      dy = py / d;
    }
  }
  p.move(dx, dy, dt);
  p.tick(dt);
  // Enemies.
  for (let i = game.enemies.length - 1; i >= 0; i--) {
    const e = game.enemies[i];
    const orbs = updateEnemy(e, p, dt, slowMul);
    for (const o of orbs) game.orbs.push(o);
    resolveTouch(e, i);
  }
  // Orbs.
  for (let i = game.orbs.length - 1; i >= 0; i--) {
    const o = game.orbs[i];
    o.x += o.vx * dt;
    o.y += o.vy * dt;
    o.life -= dt;
    if (o.life <= 0 || o.x < ARENA.x || o.x > ARENA.x + ARENA.w || o.y < ARENA.y || o.y > ARENA.y + ARENA.h) {
      game.orbs.splice(i, 1);
      continue;
    }
    resolveOrb(o, i);
  }
  // Power-ups.
  for (let i = game.powerups.length - 1; i >= 0; i--) {
    const pu = game.powerups[i];
    if (!updatePowerup(pu, p, dt)) {
      game.powerups.splice(i, 1);
      continue;
    }
    const d = Math.hypot(pu.x - p.x, pu.y - p.y);
    if (d < pu.r + p.r) {
      applyPowerup(pu.kind);
      game.powerups.splice(i, 1);
    }
  }
  // Particles & popups.
  for (let i = game.particles.length - 1; i >= 0; i--) {
    const pt = game.particles[i];
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.vx *= 0.92;
    pt.vy *= 0.92;
    pt.life -= dt;
    if (pt.life <= 0) game.particles.splice(i, 1);
  }
  for (let i = game.popups.length - 1; i >= 0; i--) {
    const pop = game.popups[i];
    pop.y -= 42 * dt;
    pop.life -= dt;
    if (pop.life <= 0) game.popups.splice(i, 1);
  }
  // Wave clear: queue empty and no enemies left.
  if (!game.debugHoldWave && game.spawnQueue.length === 0 && game.enemies.length === 0 && game.state === 'playing') {
    waveCleared();
  }
}

function morphButtonsHit(x, y) {
  // Bottom-left morph buttons: 3 buttons, 102x52 at y=VIEW_H-66.
  if (y < VIEW_H - 66 || y > VIEW_H - 14) return -1;
  for (let i = 0; i < 3; i++) {
    const bx = 30 + i * 112;
    if (x >= bx && x <= bx + 102) return i;
  }
  return -1;
}

function upgradeCardsHit(x, y) {
  const cw = 300;
  const ch = 250;
  const gap = 40;
  const total = cw * 3 + gap * 2;
  const x0 = (VIEW_W - total) / 2;
  const y0 = 250;
  if (y < y0 || y > y0 + ch) return -1;
  for (let i = 0; i < 3; i++) {
    const cx = x0 + i * (cw + gap);
    if (x >= cx && x <= cx + cw) return i;
  }
  return -1;
}

const input = new Input(canvas, (action, data) => {
  if (action === 'autopause') {
    if (game.state === 'playing') {
      game.state = 'paused';
      game.autopaused = true;
      announce('Jeda otomatis — tab berpindah.');
    }
    return;
  }
  if (action === 'pointerdown' && data) {
    if (game.state === 'title') {
      audio.ensure();
      startGame();
      return;
    }
    if (game.state === 'gameover') return; // R restarts from game over.
    if (game.state === 'upgrade') {
      const c = upgradeCardsHit(data.x, data.y);
      if (c >= 0) chooseUpgrade(c);
      return;
    }
    if (game.state === 'paused') {
      game.state = 'playing';
      game.autopaused = false;
      return;
    }
    if (game.state === 'playing') {
      const m = morphButtonsHit(data.x, data.y);
      if (m >= 0) {
        if (game.player.morph(m)) audio.sfx('morph');
      }
    }
  }
});

function handlePressed(pressed) {
  const p = game.player;
  if (pressed.has('mute')) {
    game.muted = !game.muted;
    audio.setMuted(game.muted);
    return;
  }
  if (game.state === 'title') {
    if (pressed.has('start')) {
      audio.ensure();
      startGame();
    }
    return;
  }
  if (game.state === 'gameover') {
    if (pressed.has('restart') || pressed.has('start')) startGame();
    return;
  }
  if (game.state === 'upgrade') {
    if (pressed.has('morph0')) chooseUpgrade(0);
    else if (pressed.has('morph1')) chooseUpgrade(1);
    else if (pressed.has('morph2')) chooseUpgrade(2);
    return;
  }
  if (game.state === 'paused') {
    if (pressed.has('pause') || pressed.has('start')) {
      game.state = 'playing';
      game.autopaused = false;
    } else if (pressed.has('restart')) startGame();
    return;
  }
  // playing
  if (pressed.has('pause')) {
    game.state = 'paused';
    game.autopaused = false;
    announce('Jeda. Tekan P untuk lanjut.');
    return;
  }
  if (pressed.has('restart')) {
    startGame();
    return;
  }
  if (pressed.has('morph0') && p.morph(ROCK)) audio.sfx('morph');
  if (pressed.has('morph1') && p.morph(SCISSORS)) audio.sfx('morph');
  if (pressed.has('morph2') && p.morph(PAPER)) audio.sfx('morph');
  if (pressed.has('dash')) {
    const mv = input.moveVector();
    if (p.startDash(mv.x, mv.y)) audio.sfx('dash');
  }
}

let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  let dt = (now - last) / 1000;
  last = now;
  if (dt > 0.05) dt = 0.05; // a tab away never fast-forwards the simulation.
  if (dt < 0) dt = 0;
  const pressed = input.takePressed();
  // Hover tracking for upgrade cards (mouse position).
  if (game.state === 'upgrade' && input.pointer.x !== 0) {
    game.upgradeHover = upgradeCardsHit(input.pointer.x, input.pointer.y);
  }
  handlePressed(pressed);
  if (game.state === 'playing') updatePlaying(dt);
  else game.time += dt;
  render(ctx, game);
}
requestAnimationFrame(frame);

// ---- test hooks (used by the automated playtest; not part of gameplay) ----
window.__bentuk = {
  state: () => game.state,
  score: () => game.score,
  best: () => game.best,
  lives: () => game.player.lives,
  wave: () => game.wave,
  combo: () => game.combo,
  shape: () => game.player.shape,
  enemies: () => game.enemies.length,
  enemyTypes: () => game.enemies.map((e) => e.type),
  hasBoss: () => game.enemies.some((e) => e.type === TYPES.BOSS),
  bossHp: () => {
    const b = game.enemies.find((e) => e.type === TYPES.BOSS);
    return b ? b.hp : null;
  },
  powerups: () => game.powerups.length,
  orbs: () => game.orbs.length,
  muted: () => game.muted,
  musicOn: () => audio.musicOn,
  audioReady: () => !!audio.ctx,
  tempo: () => audio._tempo(),
  upgradeChoices: () => game.upgradeChoices.map((u) => u.id),
  bonusZone: () => (game.bonusZone && game.bonusZone.active ? { x: game.bonusZone.x, y: game.bonusZone.y, r: game.bonusZone.r } : null),
  playerPos: () => ({ x: Math.round(game.player.x), y: Math.round(game.player.y) }),
  start: () => startGame(),
  hurt: (shape) => {
    game.player.invuln = 0;
    hurtPlayer(shape ?? PAPER, 'test');
  },
  snapshot: () => ({
    state: game.state,
    score: game.score,
    lives: game.player.lives,
    wave: game.wave,
    combo: game.combo,
    shape: game.player.shape,
    player: { x: Math.round(game.player.x), y: Math.round(game.player.y), r: game.player.r, shield: game.player.shield },
    enemies: game.enemies.map((e) => ({ type: e.type, x: Math.round(e.x), y: Math.round(e.y), r: e.r, shape: e.shape, hp: e.hp })),
    orbs: game.orbs.map((o) => ({ x: Math.round(o.x), y: Math.round(o.y), shape: o.shape })),
    powerups: game.powerups.map((p) => ({ kind: p.kind, x: Math.round(p.x), y: Math.round(p.y) })),
  }),
  spawnAt: (type, shape, x, y) => {
    const e = makeEnemy(type, x, y, game.wave);
    if (shape !== undefined) e.shape = shape;
    game.enemies.push(e);
    return game.enemies.length;
  },
  spawn: (type, shape) => {
    const pos = spawnPos();
    const e = makeEnemy(type, pos.x, pos.y, game.wave);
    if (shape !== undefined) e.shape = shape;
    game.enemies.push(e);
    return game.enemies.length;
  },
  dropPowerup: (kind) => {
    game.powerups.push(makePowerup(kind, game.player.x + 40, game.player.y));
    return game.powerups.length;
  },
  forceWaveClear: () => {
    game.spawnQueue = [];
    game.enemies = [];
  },
  holdWave: (v) => { game.debugHoldWave = !!v; },
  clearEnemies: () => {
    game.enemies = [];
    game.orbs = [];
  },
  setWave: (w) => {
    game.wave = w;
    game.enemies = [];
    game.spawnQueue = [];
    buildWave(w);
  },
  setScore: (s) => { game.score = s; },
};
