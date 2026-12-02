// BENTUK! — pemain: gerak, morph bentuk, dash, cooldown, kebal sesaat.
import { ARENA, TUNING } from './config.js';

export class Player {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = ARENA.x + ARENA.w / 2;
    this.y = ARENA.y + ARENA.h / 2;
    this.vx = 0;
    this.vy = 0;
    this.form = 'rock';
    this.morphCooldown = 0;
    this.dashCooldown = 0;
    this.dashTime = 0;
    this.dashDirX = 0;
    this.dashDirY = -1;
    this.invuln = 0;
    this.moving = false;
  }

  morphTo(form, now) {
    if (this.morphCooldown > 0 || this.form === form) return false;
    this.form = form;
    this.morphCooldown = TUNING.morphCooldown;
    return true;
  }

  update(dt, input) {
    this.morphCooldown = Math.max(0, this.morphCooldown - dt);
    this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    this.invuln = Math.max(0, this.invuln - dt);
    let ax = 0;
    let ay = 0;
    if (input.isDown('ArrowLeft') || input.isDown('KeyA')) ax -= 1;
    if (input.isDown('ArrowRight') || input.isDown('KeyD')) ax += 1;
    if (input.isDown('ArrowUp') || input.isDown('KeyW')) ay -= 1;
    if (input.isDown('ArrowDown') || input.isDown('KeyS')) ay += 1;
    const len = Math.hypot(ax, ay);
    this.moving = len > 0;
    if (len > 0) {
      ax /= len;
      ay /= len;
      this.dashDirX = ax;
      this.dashDirY = ay;
    }
    if (this.dashTime > 0) {
      this.dashTime -= dt;
      this.x += this.dashDirX * TUNING.dashSpeed * dt;
      this.y += this.dashDirY * TUNING.dashSpeed * dt;
    } else {
      const sp = TUNING.playerSpeed;
      this.x += ax * sp * dt;
      this.y += ay * sp * dt;
    }
    this.x = Math.max(ARENA.x + TUNING.playerRadius, Math.min(ARENA.x + ARENA.w - TUNING.playerRadius, this.x));
    this.y = Math.max(ARENA.y + TUNING.playerRadius, Math.min(ARENA.y + ARENA.h - TUNING.playerRadius, this.y));
  }

  tryDash() {
    if (this.dashCooldown > 0 || this.dashTime > 0) return false;
    this.dashCooldown = TUNING.dashCooldown;
    this.dashTime = TUNING.dashTime;
    this.invuln = Math.max(this.invuln, TUNING.dashTime + 0.05);
    return true;
  }
}
