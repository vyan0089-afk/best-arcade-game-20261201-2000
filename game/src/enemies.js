// BENTUK! v2 — enemies: five behaviours plus the golden one and the boss.
// Every enemy has a shape; touching the player is always an RPS duel:
// player beats enemy -> enemy dies; same shape -> both bounce; enemy beats
// player -> player loses a life (or a shield). The boss is a big enemy with
// HP, a shape that changes on a timer, charges, and minion summons.

import { ARENA, ROCK, SCISSORS, PAPER, waveSpeed } from './config.js';

export const TYPES = {
  CHASER: 'chaser', // Pemburu — seeks the player, steady.
  SHOOTER: 'shooter', // Penembak — keeps distance, fires shaped orbs.
  SPLITTER: 'splitter', // Pembelah — splits into 2 fast minis on death.
  DODGER: 'dodger', // Penghindar — flees when the player closes in.
  BOUNCER: 'bouncer', // Pemantul — straight lines, bounces off walls.
  GOLDEN: 'golden', // Emas — very fast, shape cycles, worth 500.
  BOSS: 'boss', // Raja — big, HP bar, charges, summons minis.
  MINI: 'mini', // Mini — small fast chaser from a splitter or the boss.
};

const RADIUS = {
  [TYPES.CHASER]: 22, [TYPES.SHOOTER]: 22, [TYPES.SPLITTER]: 26,
  [TYPES.DODGER]: 18, [TYPES.BOUNCER]: 20, [TYPES.GOLDEN]: 18,
  [TYPES.BOSS]: 54, [TYPES.MINI]: 12,
};

const SPEED_MUL = {
  [TYPES.CHASER]: 1.0, [TYPES.SHOOTER]: 0.85, [TYPES.SPLITTER]: 0.8,
  [TYPES.DODGER]: 1.25, [TYPES.BOUNCER]: 1.5, [TYPES.GOLDEN]: 1.7,
  [TYPES.BOSS]: 0.7, [TYPES.MINI]: 1.5,
};

export function randomShape() {
  return Math.floor(Math.random() * 3);
}

export function makeEnemy(type, x, y, wave) {
  const base = waveSpeed(wave) * (SPEED_MUL[type] || 1);
  return {
    type,
    x, y,
    r: RADIUS[type],
    shape: randomShape(),
    hp: type === TYPES.BOSS ? 6 : 1,
    speed: base,
    vx: 0, vy: 0,
    shootCd: 1.5 + Math.random() * 1.5,
    shapeTimer: type === TYPES.GOLDEN ? 0.4 : (type === TYPES.BOSS ? 2 : 0),
    chargeCd: 4,
    charging: 0,
    summonAtHalf: type === TYPES.BOSS,
    wobbleSeed: Math.random() * Math.PI * 2,
    dead: false,
    spawnAge: 0,
  };
}

function clampToArena(e) {
  e.x = Math.max(ARENA.x + e.r, Math.min(ARENA.x + ARENA.w - e.r, e.x));
  e.y = Math.max(ARENA.y + e.r, Math.min(ARENA.y + ARENA.h - e.r, e.y));
}

// Move one enemy for dt seconds. Returns orbs fired this frame (shooter).
export function updateEnemy(e, player, dt, slowMul) {
  e.spawnAge += dt;
  const dx = player.x - e.x;
  const dy = player.y - e.y;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = dx / dist;
  const ny = dy / dist;
  const sp = e.speed * slowMul;
  const orbs = [];

  switch (e.type) {
    case TYPES.CHASER:
    case TYPES.MINI: {
      e.x += nx * sp * dt;
      e.y += ny * sp * dt;
      break;
    }
    case TYPES.SHOOTER: {
      // Keep ~260px away, strafe sideways; fire a shaped orb.
      const want = 260;
      const away = dist < want ? -1 : 1;
      const side = Math.sin(e.wobbleSeed + e.spawnAge * 1.4);
      e.x += (nx * away * sp * 0.7 + -ny * side * sp * 0.5) * dt;
      e.y += (ny * away * sp * 0.7 + nx * side * sp * 0.5) * dt;
      e.shootCd -= dt;
      if (e.shootCd <= 0 && dist < 520) {
        e.shootCd = 2.4;
        orbs.push({
          x: e.x, y: e.y, r: 9, shape: e.shape,
          vx: nx * 240, vy: ny * 240, life: 4,
        });
      }
      break;
    }
    case TYPES.SPLITTER: {
      e.x += nx * sp * dt;
      e.y += ny * sp * dt;
      break;
    }
    case TYPES.DODGER: {
      // Flee when close, wander otherwise.
      if (dist < 200) {
        e.x += -nx * sp * dt;
        e.y += -ny * sp * dt;
      } else {
        e.x += Math.cos(e.wobbleSeed + e.spawnAge * 2.1) * sp * 0.6 * dt;
        e.y += Math.sin(e.wobbleSeed * 1.3 + e.spawnAge * 1.7) * sp * 0.6 * dt;
      }
      break;
    }
    case TYPES.BOUNCER: {
      if (e.vx === 0 && e.vy === 0) {
        const a = Math.random() * Math.PI * 2;
        e.vx = Math.cos(a);
        e.vy = Math.sin(a);
      }
      e.x += e.vx * sp * dt;
      e.y += e.vy * sp * dt;
      if (e.x - e.r < ARENA.x || e.x + e.r > ARENA.x + ARENA.w) e.vx *= -1;
      if (e.y - e.r < ARENA.y || e.y + e.r > ARENA.y + ARENA.h) e.vy *= -1;
      break;
    }
    case TYPES.GOLDEN: {
      e.shapeTimer -= dt;
      if (e.shapeTimer <= 0) {
        e.shapeTimer = 0.4;
        e.shape = (e.shape + 1) % 3;
      }
      // Fast, keeps a little distance, darts around.
      const flee = dist < 140 ? -1 : 0.4;
      e.x += (nx * flee * sp + Math.cos(e.spawnAge * 3) * sp * 0.5) * dt;
      e.y += (ny * flee * sp + Math.sin(e.spawnAge * 2.6) * sp * 0.5) * dt;
      break;
    }
    case TYPES.BOSS: {
      e.shapeTimer -= dt;
      if (e.shapeTimer <= 0) {
        e.shapeTimer = 2;
        e.shape = (e.shape + 1 + Math.floor(Math.random() * 2)) % 3;
      }
      e.chargeCd -= dt;
      if (e.charging > 0) {
        e.charging -= dt;
        e.x += e.vx * sp * 2.6 * dt;
        e.y += e.vy * sp * 2.6 * dt;
      } else if (e.chargeCd <= 0 && dist < 520) {
        e.chargeCd = 4;
        e.charging = 0.55;
        e.vx = nx;
        e.vy = ny;
      } else {
        e.x += nx * sp * dt;
        e.y += ny * sp * dt;
      }
      break;
    }
    default: break;
  }
  clampToArena(e);
  return orbs;
}

// Composition of a wave: which types appear, in what order of unlocking.
export function waveComposition(wave) {
  const list = [TYPES.CHASER];
  if (wave >= 3) list.push(TYPES.DODGER);
  if (wave >= 4) list.push(TYPES.BOUNCER);
  if (wave >= 6) list.push(TYPES.SPLITTER);
  if (wave >= 7) list.push(TYPES.SHOOTER);
  return list;
}

export { ROCK, SCISSORS, PAPER };
