// WARNA! v3 — player: movement, color switching, dash, lives.
// One job: the player orb. Color switch is INSTANT (same-frame), no cooldown.
import { ARENA, COLOR_IDS } from './config.js';
import { nextColorId } from './colors.js';

export function makePlayer() {
  return {
    x: ARENA.x + ARENA.w / 2,
    y: ARENA.y + ARENA.h - 70,
    r: 26,
    colorId: 'blue',
    speed: 340,
    lives: 3,
    maxLives: 3,
    dashCooldown: 0,
    dashTime: 0,
    dashCooldownMax: 2.0,
    invuln: 0,
    shield: false,
    magnetRadius: 0,
    vx: 0, vy: 0,
    moving: false,
  };
}

export function switchPlayerColor(p, colorId) {
  if (!COLOR_IDS.includes(colorId)) return false;
  if (p.colorId === colorId) return false;
  p.colorId = colorId;
  return true;
}

export function cyclePlayerColor(p) {
  p.colorId = nextColorId(p.colorId);
  return p.colorId;
}

export function startDash(p) {
  if (p.dashCooldown > 0) return false;
  p.dashTime = 0.16;
  p.dashCooldown = p.dashCooldownMax;
  p.invuln = Math.max(p.invuln, 0.25);
  return true;
}

export function updatePlayer(p, input, dt) {
  p.dashCooldown = Math.max(0, p.dashCooldown - dt);
  p.dashTime = Math.max(0, p.dashTime - dt);
  p.invuln = Math.max(0, p.invuln - dt);
  let ax = 0;
  let ay = 0;
  if (input.left) ax -= 1;
  if (input.right) ax += 1;
  if (input.up) ay -= 1;
  if (input.down) ay += 1;
  if (input.pointerActive) {
    const dx = input.pointerX - p.x;
    const dy = input.pointerY - p.y;
    const d = Math.hypot(dx, dy);
    if (d > 12) {
      ax = dx / d;
      ay = dy / d;
    }
  }
  const len = Math.hypot(ax, ay);
  if (len > 0.01) {
    ax /= len;
    ay /= len;
    p.moving = true;
  } else {
    p.moving = false;
  }
  const dashMul = p.dashTime > 0 ? 2.6 : 1;
  p.vx = ax * p.speed * dashMul;
  p.vy = ay * p.speed * dashMul;
  p.x += p.vx * dt;
  p.y += p.vy * dt;
  p.x = Math.max(ARENA.x + p.r, Math.min(ARENA.x + ARENA.w - p.r, p.x));
  p.y = Math.max(ARENA.y + p.r, Math.min(ARENA.y + ARENA.h - p.r, p.y));
}

export function hurtPlayer(p) {
  if (p.invuln > 0) return 'invuln';
  if (p.shield) {
    p.shield = false;
    p.invuln = 1.2;
    return 'shield';
  }
  p.lives -= 1;
  p.invuln = 1.5;
  return 'hit';
}
