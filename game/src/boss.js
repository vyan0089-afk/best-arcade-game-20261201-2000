// WARNA! v3 — boss: the giant color-cycling disc on every 5th wave.
// One job: boss state. The boss only takes damage from a same-color touch.
import { ARENA, COLOR_IDS } from './config.js';

export function makeBoss(wave) {
  return {
    x: ARENA.x + ARENA.w / 2,
    y: ARENA.y + 130,
    r: 62,
    hp: 6,
    maxHp: 6,
    colorId: 'red',
    colorTimer: 2.0,
    vx: 70,
    chargeTimer: 3.5,
    charging: false,
    spawnTimer: 4,
    alive: true,
    flash: 0,
    wave,
  };
}

export function updateBoss(b, player, dt) {
  if (!b.alive) return;
  b.flash = Math.max(0, b.flash - dt);
  b.colorTimer -= dt;
  if (b.colorTimer <= 0) {
    b.colorTimer = 2.0;
    const others = COLOR_IDS.filter((c) => c !== b.colorId);
    b.colorId = others[Math.floor(Math.random() * others.length)];
  }
  b.chargeTimer -= dt;
  if (b.chargeTimer <= 0) {
    b.charging = true;
    b.chargeTimer = 4.5;
  }
  if (b.charging) {
    const dx = player.x - b.x;
    const dy = player.y - b.y;
    const d = Math.hypot(dx, dy) || 1;
    b.x += (dx / d) * 230 * dt;
    b.y += (dy / d) * 230 * dt;
    if (d < 90) b.charging = false;
  } else {
    b.x += b.vx * dt;
    if (b.x < ARENA.x + b.r) { b.x = ARENA.x + b.r; b.vx = Math.abs(b.vx); }
    if (b.x > ARENA.x + ARENA.w - b.r) { b.x = ARENA.x + ARENA.w - b.r; b.vx = -Math.abs(b.vx); }
  }
  b.spawnTimer -= dt;
}

export function bossTouchesPlayer(b, p) {
  const dx = b.x - p.x;
  const dy = b.y - p.y;
  const rr = b.r + p.r - 8;
  return dx * dx + dy * dy < rr * rr;
}

// Same color touch damages the boss; different color hurts the player.
export function bossTouchIsHit(b, playerColorId) {
  return b.colorId === playerColorId;
}

export function damageBoss(b) {
  b.hp -= 1;
  b.flash = 0.25;
  if (b.hp <= 0) {
    b.alive = false;
    return true;
  }
  return false;
}
