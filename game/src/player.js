// BENTUK! v2 — the player: a morphing disc with a face, a star badge and a
// thick outline, deliberately unmistakable next to a paper enemy (plain pale
// disc, thin outline, no face, no badge, smaller).

import { ARENA, ROCK, TUNE } from './config.js';

export class Player {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = ARENA.x + ARENA.w / 2;
    this.y = ARENA.y + ARENA.h / 2;
    this.r = TUNE.playerRadius;
    this.shape = ROCK;
    this.lives = TUNE.startLives;
    this.maxLives = TUNE.startLives;
    this.speed = TUNE.playerSpeed;
    this.morphCd = 0;
    this.morphCdMax = TUNE.morphCooldown;
    this.dashCd = 0;
    this.dashCdMax = TUNE.dashCooldown;
    this.dashTime = 0;
    this.dashDx = 0;
    this.dashDy = 0;
    this.invuln = 0;
    this.shield = false;
    this.magnetTime = 0;
    this.slowTime = 0;
    this.starTime = 0;
    this.facing = 1; // -1 left, 1 right (for the face)
    this.wobble = 0; // squash-and-stretch timer after morph/kill
  }

  // Effective cooldowns after upgrades (multipliers applied by main).
  applyUpgrades(u) {
    this.speed = TUNE.playerSpeed * (u.speedMul || 1);
    this.morphCdMax = TUNE.morphCooldown * (u.morphMul || 1);
    this.dashCdMax = TUNE.dashCooldown * (u.dashMul || 1);
  }

  morph(shape) {
    if (this.morphCd > 0 || this.shape === shape) return false;
    this.shape = shape;
    this.morphCd = this.morphCdMax;
    this.wobble = 0.18;
    return true;
  }

  dash() {
    if (this.dashCd > 0 || this.dashTime > 0) return false;
    this.dashTime = TUNE.dashTime;
    this.dashCd = this.dashCdMax;
    return true;
  }

  move(dx, dy, dt) {
    if (this.dashTime > 0) {
      this.dashTime -= dt;
      this.x += this.dashDx * TUNE.dashSpeed * dt;
      this.y += this.dashDy * TUNE.dashSpeed * dt;
    } else {
      this.x += dx * this.speed * dt;
      this.y += dy * this.speed * dt;
    }
    if (dx !== 0) this.facing = dx > 0 ? 1 : -1;
    this.x = Math.max(ARENA.x + this.r, Math.min(ARENA.x + ARENA.w - this.r, this.x));
    this.y = Math.max(ARENA.y + this.r, Math.min(ARENA.y + ARENA.h - this.r, this.y));
  }

  startDash(dx, dy) {
    if (dx === 0 && dy === 0) {
      dx = this.facing;
      dy = 0;
    }
    const len = Math.hypot(dx, dy) || 1;
    this.dashDx = dx / len;
    this.dashDy = dy / len;
    return this.dash();
  }

  tick(dt) {
    if (this.morphCd > 0) this.morphCd -= dt;
    if (this.dashCd > 0) this.dashCd -= dt;
    if (this.invuln > 0) this.invuln -= dt;
    if (this.magnetTime > 0) this.magnetTime -= dt;
    if (this.slowTime > 0) this.slowTime -= dt;
    if (this.starTime > 0) this.starTime -= dt;
    if (this.wobble > 0) this.wobble -= dt;
  }

  get invulnerable() {
    return this.invuln > 0 || this.dashTime > 0;
  }

  get pickupRadius() {
    return this.magnetTime > 0 ? 120 : 34;
  }

  hurt() {
    if (this.shield) {
      this.shield = false;
      this.invuln = Math.max(this.invuln, 1.0);
      return 'shield';
    }
    this.lives -= 1;
    this.invuln = TUNE.invulnTime;
    return 'hit';
  }
}
