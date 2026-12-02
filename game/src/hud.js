// WARNA! v3 — hud: score, lives, wave, combo, NEKAT, color buttons, banners.
// One job: every HUD element. Criterion 1 lives or dies here: score on top,
// lives in a corner, wave number, game over with the final score.
import { PALETTE, VIEW_W, VIEW_H, ARENA, COLOR_IDS } from './config.js';
import { COLORS } from './colors.js';

export function drawHud(ctx, s) {
  ctx.save();
  // Top bar.
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(0, 0, VIEW_W, 84);
  ctx.fillStyle = 'rgba(245,241,230,0.15)';
  ctx.fillRect(0, 84, VIEW_W, 2);
  // Lives (hearts) top-left.
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 26px system-ui, sans-serif';
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText('NYAWA', 24, 26);
  for (let i = 0; i < s.player.maxLives; i++) {
    ctx.fillStyle = i < s.player.lives ? '#ff4d5e' : 'rgba(245,241,230,0.25)';
    ctx.font = '28px system-ui, sans-serif';
    ctx.fillText('♥', 24 + i * 32, 56);
  }
  // Score big, top-center.
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 40px system-ui, sans-serif';
  ctx.fillText(String(s.score), VIEW_W / 2, 34);
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillStyle = PALETTE.dim;
  ctx.fillText('SKOR', VIEW_W / 2, 64);
  // Wave + formation top-right.
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.fillText(`GELOMBANG ${s.wave}`, VIEW_W - 24, 26);
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillStyle = s.boss ? '#ffd94d' : PALETTE.dim;
  ctx.fillText(s.boss ? `BOS WARNA — HP ${s.boss.hp}/${s.boss.maxHp}` : `FORMASI: ${s.formationName}`, VIEW_W - 24, 56);
  // Combo + NEKAT under the score.
  if (s.combo > 1 || s.graze.mult > 1) {
    ctx.textAlign = 'center';
    const y = 108;
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillStyle = '#ffd94d';
    const parts = [];
    if (s.combo > 1) parts.push(`KOMBO ×${s.combo}`);
    if (s.graze.mult > 1) parts.push(`NEKAT ×${s.graze.mult.toFixed(1)}`);
    ctx.fillText(parts.join('  '), VIEW_W / 2, y);
    // Combo timer bar.
    if (s.combo > 1) {
      const w = 160;
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(VIEW_W / 2 - w / 2, y + 12, w, 7);
      ctx.fillStyle = '#ffd94d';
      ctx.fillRect(VIEW_W / 2 - w / 2, y + 12, w * Math.max(0, s.comboTimer / s.comboWindow), 7);
    }
  }
  // Active effects, left edge inside arena.
  ctx.textAlign = 'left';
  ctx.font = 'bold 15px system-ui, sans-serif';
  let ey = ARENA.y + 16;
  if (s.player.shield) { ctx.fillStyle = '#3fa7ff'; ctx.fillText('◉ PERISAI', ARENA.x + 12, ey); ey += 22; }
  if (s.slowTimer > 0) { ctx.fillStyle = '#37e08b'; ctx.fillText(`◔ LAMBAT ${Math.ceil(s.slowTimer)} dtk`, ARENA.x + 12, ey); ey += 22; }
  if (s.starTimer > 0) { ctx.fillStyle = '#ffd94d'; ctx.fillText(`★ KOMBO TERKUNCI ${Math.ceil(s.starTimer)} dtk`, ARENA.x + 12, ey); ey += 22; }
  if (s.player.magnetRadius > 0) { ctx.fillStyle = '#ffc93c'; ctx.fillText('U MAGNET', ARENA.x + 12, ey); ey += 22; }
  // Dash cooldown, bottom-left.
  ctx.fillStyle = PALETTE.dim;
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.fillText(s.player.dashCooldown > 0 ? `DASH ${s.player.dashCooldown.toFixed(1)} dtk` : 'DASH SIAP [Spasi]', 24, VIEW_H - 16);
  // High score, bottom-right.
  ctx.textAlign = 'right';
  ctx.fillText(`REKOR ${s.highScore}`, VIEW_W - 24, VIEW_H - 16);
  ctx.restore();
}

export function drawColorButtons(ctx, s) {
  // Three big color buttons, bottom-center. Active one is raised + ringed.
  const cy = VIEW_H - 52;
  const gap = 92;
  const cx = VIEW_W / 2;
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < COLOR_IDS.length; i++) {
    const id = COLOR_IDS[i];
    const c = COLORS[id];
    const x = cx + (i - 1) * gap;
    const active = s.player.colorId === id;
    if (active) {
      ctx.beginPath();
      ctx.arc(x, cy, 34, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, cy, 28, 0, Math.PI * 2);
    ctx.fillStyle = c.hex;
    ctx.fill();
    ctx.fillStyle = '#17132e';
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText(c.shape, x, cy - 1);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.fillText(`${c.key} / ${c.keyAlt}`, x, cy + 42);
  }
  ctx.restore();
  return [
    { id: 'red', x: cx - gap, y: cy, r: 34 },
    { id: 'blue', x: cx, y: cy, r: 34 },
    { id: 'yellow', x: cx + gap, y: cy, r: 34 },
  ];
}

export function drawBanner(ctx, text, sub, color) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(23,19,46,0.72)';
  ctx.fillRect(VIEW_W / 2 - 420, 300, 840, 120);
  ctx.fillStyle = color || '#ffd94d';
  ctx.font = 'bold 44px system-ui, sans-serif';
  ctx.fillText(text, VIEW_W / 2, 340);
  if (sub) {
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText(sub, VIEW_W / 2, 388);
  }
  ctx.restore();
}
