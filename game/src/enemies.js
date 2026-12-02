// WARNA! v3 — enemies: movement, kinds, and the eat-or-die rule.
// One job: enemy entities. Kinds: drifter, wobbler, zigzag, shooter, golden.
import { ARENA } from './config.js';
import { randomColorId } from './colors.js';

let nextId = 1;

export function makeEnemy(spec, wave) {
  return {
    id: nextId++,
    x: spec.x, y: spec.y,
    vx: spec.vx, vy: spec.vy,
    kind: spec.kind,
    colorId: spec.colorId,
    r: spec.kind === 'golden' ? 20 : 19 + Math.min(8, wave),
    wobblePhase: Math.random() * Math.PI * 2,
    wobbleAmp: 28,
    shootTimer: 1.5 + Math.random() * 2,
    alive: true,
    flash: 0,
  };
}

export function updateEnemy(e, dt, wave, arena = ARENA, player = null) {
  if (!e.alive) return;
  e.flash = Math.max(0, e.flash - dt);
  e.wobblePhase += dt * 2.2;
  let vx = e.vx;
  let vy = e.vy;
  if (e.kind === 'wobbler') {
    vx += Math.cos(e.wobblePhase) * 40;
  }
  if (e.kind === 'zigzag') {
    vx = Math.abs(e.vx) * Math.sign(Math.sin(e.wobblePhase)) || e.vx;
  }
  // Drift toward the player (golden flees instead): the arena stays
  // dangerous even for a player who stands still — idle must lose.
  if (player) {
    const dx = player.x - e.x;
    const dy = player.y - e.y;
    const d = Math.hypot(dx, dy) || 1;
    const bias = e.kind === 'golden' ? -22 : 20;
    vx += (dx / d) * bias;
    vy += (dy / d) * bias;
  }
  e.x += vx * dt;
  e.y += vy * dt;
  // Bounce inside the arena.
  if (e.x < arena.x + e.r) { e.x = arena.x + e.r; e.vx = Math.abs(e.vx); }
  if (e.x > arena.x + arena.w - e.r) { e.x = arena.x + arena.w - e.r; e.vx = -Math.abs(e.vx); }
  if (e.y < arena.y + e.r) { e.y = arena.y + e.r; e.vy = Math.abs(e.vy); }
  if (e.y > arena.y + arena.h - e.r) { e.y = arena.y + arena.h - e.r; e.vy = -Math.abs(e.vy); }
}

export function enemyTouchesPlayer(e, p) {
  const dx = e.x - p.x;
  const dy = e.y - p.y;
  const rr = e.r + p.r;
  return dx * dx + dy * dy < rr * rr;
}

// The core rule: same color (or golden wild) is food; different color kills.
export function enemyIsEdible(e, playerColorId) {
  return e.colorId === 'gold' || e.colorId === playerColorId;
}

export function makeShooterBolt(e, player) {
  const dx = player.x - e.x;
  const dy = player.y - e.y;
  const d = Math.hypot(dx, dy) || 1;
  return {
    x: e.x, y: e.y,
    vx: (dx / d) * 190, vy: (dy / d) * 190,
    colorId: e.colorId, r: 9, alive: true, life: 5,
  };
}

export function spawnShooterIfDue(wave) {
  return wave >= 3;
}

export function shooterColorId() {
  return randomColorId();
}
