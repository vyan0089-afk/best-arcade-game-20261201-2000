// WARNA! v3 — render: everything drawn on the canvas except the HUD.
// One job: draw arena, player, enemies, boss, power-ups, particles, banners.
import { PALETTE, VIEW_W, VIEW_H, ARENA } from './config.js';
import { colorOf } from './colors.js';

export function drawBackground(ctx, theme) {
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = theme.bg2;
  ctx.fillRect(ARENA.x, ARENA.y, ARENA.w, ARENA.h);
  ctx.strokeStyle = 'rgba(245,241,230,0.25)';
  ctx.lineWidth = 3;
  ctx.strokeRect(ARENA.x, ARENA.y, ARENA.w, ARENA.h);
  // Subtle dot grid so motion reads.
  ctx.fillStyle = 'rgba(245,241,230,0.06)';
  for (let x = ARENA.x + 40; x < ARENA.x + ARENA.w; x += 80) {
    for (let y = ARENA.y + 40; y < ARENA.y + ARENA.h; y += 80) {
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawBonusRing(ctx, ring) {
  if (!ring.active) return;
  ctx.save();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 5;
  ctx.setLineDash([18, 10]);
  ctx.beginPath();
  ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ZONA BONUS ×2', ring.x, ring.y - ring.r - 12);
  ctx.restore();
}

export function drawEnemy(ctx, e, time) {
  const c = colorOf(e.colorId);
  const pulse = e.kind === 'golden' ? 1 + Math.sin(time * 6) * 0.12 : 1;
  const r = e.r * pulse;
  ctx.save();
  ctx.translate(e.x, e.y);
  // White rim so every disc reads at a glance.
  ctx.beginPath();
  ctx.arc(0, 0, r + 3, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = c.hex;
  ctx.fill();
  if (e.flash > 0) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fill();
  }
  // Shape glyph = second channel for the color.
  ctx.fillStyle = '#17132e';
  ctx.font = `bold ${Math.round(r * 0.9)}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(c.shape, 0, 1);
  if (e.kind === 'golden') {
    ctx.strokeStyle = '#fff7c0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, r + 7, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawBolt(ctx, b) {
  const c = colorOf(b.colorId);
  ctx.save();
  ctx.beginPath();
  ctx.arc(b.x, b.y, b.r + 2, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
  ctx.fillStyle = c.hex;
  ctx.fill();
  ctx.restore();
}

export function drawBoss(ctx, b, time) {
  const c = colorOf(b.colorId);
  ctx.save();
  ctx.translate(b.x, b.y);
  const wob = Math.sin(time * 3) * 3;
  ctx.beginPath();
  ctx.arc(0, 0, b.r + 6 + wob, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, b.r, 0, Math.PI * 2);
  ctx.fillStyle = c.hex;
  ctx.fill();
  if (b.flash > 0) {
    ctx.beginPath();
    ctx.arc(0, 0, b.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fill();
  }
  ctx.fillStyle = '#17132e';
  ctx.font = 'bold 44px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(c.shape, 0, 2);
  // Crown.
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.moveTo(-26, -b.r - 4);
  ctx.lineTo(-26, -b.r - 22);
  ctx.lineTo(-13, -b.r - 10);
  ctx.lineTo(0, -b.r - 24);
  ctx.lineTo(13, -b.r - 10);
  ctx.lineTo(26, -b.r - 22);
  ctx.lineTo(26, -b.r - 4);
  ctx.closePath();
  ctx.fill();
  // HP bar above the boss.
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(-55, -b.r - 42, 110, 12);
  ctx.fillStyle = PALETTE.ok;
  ctx.fillRect(-53, -b.r - 40, 106 * (b.hp / b.maxHp), 8);
  ctx.restore();
}

export function drawPlayer(ctx, p, time) {
  const c = colorOf(p.colorId);
  ctx.save();
  if (p.invuln > 0 && Math.floor(time * 10) % 2 === 0) ctx.globalAlpha = 0.45;
  ctx.translate(p.x, p.y);
  // Magnet ring.
  if (p.magnetRadius > 0) {
    ctx.beginPath();
    ctx.arc(0, 0, p.r + p.magnetRadius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(245,241,230,0.18)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  // White ring + crown marker: the player is unmistakable.
  ctx.beginPath();
  ctx.arc(0, 0, p.r + 5, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, p.r, 0, Math.PI * 2);
  ctx.fillStyle = c.hex;
  ctx.fill();
  ctx.fillStyle = '#17132e';
  ctx.font = `bold ${Math.round(p.r * 0.95)}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(c.shape, 0, 1);
  // Eyes + crown.
  ctx.fillStyle = '#17132e';
  ctx.beginPath();
  ctx.arc(-9, -6, 3, 0, Math.PI * 2);
  ctx.arc(9, -6, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.moveTo(-12, -p.r - 2);
  ctx.lineTo(-12, -p.r - 12);
  ctx.lineTo(0, -p.r - 5);
  ctx.lineTo(12, -p.r - 12);
  ctx.lineTo(12, -p.r - 2);
  ctx.closePath();
  ctx.fill();
  if (p.shield) {
    ctx.beginPath();
    ctx.arc(0, 0, p.r + 12, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(63,167,255,0.9)';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  ctx.restore();
}

export function drawPowerup(ctx, p) {
  const bobY = p.y + Math.sin(p.bob) * 4;
  ctx.save();
  ctx.translate(p.x, bobY);
  ctx.beginPath();
  ctx.arc(0, 0, p.r + 3, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  const fill = { shield: '#3fa7ff', life: '#ff4d5e', magnet: '#ffc93c', slow: '#37e08b', star: '#ffd94d' }[p.kind];
  ctx.beginPath();
  ctx.arc(0, 0, p.r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  const glyph = { shield: '◉', life: '♥', magnet: 'U', slow: '◔', star: '★' }[p.kind];
  ctx.fillStyle = '#17132e';
  ctx.font = 'bold 18px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(glyph, 0, 1);
  ctx.restore();
}

export function drawParticles(ctx, particles) {
  for (const pt of particles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function drawPopups(ctx, popups) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const pp of popups) {
    ctx.globalAlpha = Math.max(0, pp.life / pp.maxLife);
    ctx.font = `bold ${pp.size}px system-ui, sans-serif`;
    ctx.fillStyle = pp.color;
    ctx.fillText(pp.text, pp.x, pp.y);
  }
  ctx.restore();
}

export function drawThreatRing(ctx, e) {
  // Nearest wrong-color enemy pulses with a red ring: eye on the threat.
  ctx.save();
  ctx.beginPath();
  ctx.arc(e.x, e.y, e.r + 8 + Math.sin(Date.now() / 120) * 3, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,46,77,0.85)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}
