// BENTUK! v2 — all canvas drawing. One flat, bold style: paper cream,
// ink, red, teal, amber. The player is unmistakable: thick ink outline,
// white fill, a face, a gold star badge, 20% bigger than a paper enemy
// (plain pale disc, thin outline, no face, no badge).

import { ARENA, VIEW_W, VIEW_H, ROCK, SCISSORS, PAPER, SHAPE_NAMES, SHAPE_COLORS, SHAPE_DARK, themeForWave, TUNE } from './config.js';
import { TYPES } from './enemies.js';
import { POWERUP_INFO } from './powerups.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function heart(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.9);
  ctx.bezierCurveTo(x - s * 1.1, y + s * 0.1, x - s * 0.7, y - s * 0.9, x, y - s * 0.25);
  ctx.bezierCurveTo(x + s * 0.7, y - s * 0.9, x + s * 1.1, y + s * 0.1, x, y + s * 0.9);
  ctx.fill();
}

function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

// Vector glyphs (no emoji): rock = lumpy fist, scissors = two blades,
// paper = folded sheet.
export function glyph(ctx, shape, x, y, s, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (shape === ROCK) {
    ctx.beginPath();
    ctx.arc(-s * 0.28, -s * 0.3, s * 0.3, 0, Math.PI * 2);
    ctx.arc(s * 0.05, -s * 0.42, s * 0.3, 0, Math.PI * 2);
    ctx.arc(s * 0.34, -s * 0.28, s * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, s * 0.08, s * 0.52, 0, Math.PI * 2);
    ctx.fill();
  } else if (shape === SCISSORS) {
    ctx.lineWidth = s * 0.16;
    ctx.beginPath();
    ctx.moveTo(-s * 0.5, -s * 0.45);
    ctx.lineTo(s * 0.45, s * 0.4);
    ctx.moveTo(s * 0.5, -s * 0.45);
    ctx.lineTo(-s * 0.45, s * 0.4);
    ctx.stroke();
    ctx.lineWidth = s * 0.1;
    ctx.beginPath();
    ctx.arc(-s * 0.55, -s * 0.55, s * 0.2, 0, Math.PI * 2);
    ctx.arc(s * 0.55, -s * 0.55, s * 0.2, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    const w = s * 0.9;
    const h = s * 1.05;
    ctx.lineWidth = s * 0.1;
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    ctx.lineTo(w / 2 - s * 0.3, -h / 2);
    ctx.lineTo(w / 2, -h / 2 + s * 0.3);
    ctx.lineTo(w / 2, h / 2);
    ctx.lineTo(-w / 2, h / 2);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(w / 2 - s * 0.3, -h / 2);
    ctx.lineTo(w / 2 - s * 0.3, -h / 2 + s * 0.3);
    ctx.lineTo(w / 2, -h / 2 + s * 0.3);
    ctx.stroke();
    ctx.lineWidth = s * 0.08;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + s * 0.18, -s * 0.1);
    ctx.lineTo(w / 2 - s * 0.18, -s * 0.1);
    ctx.moveTo(-w / 2 + s * 0.18, s * 0.18);
    ctx.lineTo(w / 2 - s * 0.18, s * 0.18);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBackground(ctx, g, time) {
  const theme = themeForWave(g.wave);
  ctx.fillStyle = theme.sky;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = theme.floor;
  ctx.fillRect(ARENA.x, ARENA.y, ARENA.w, ARENA.h);
  // Dotted grid.
  ctx.fillStyle = theme.floorAlt;
  for (let x = ARENA.x + 40; x < ARENA.x + ARENA.w; x += 80) {
    for (let y = ARENA.y + 40; y < ARENA.y + ARENA.h; y += 80) {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Decorations drifting slowly (theme-specific).
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = theme.accent;
  for (let i = 0; i < 8; i++) {
    const dx = ((i * 173 + time * 12) % (ARENA.w + 80)) - 40 + ARENA.x;
    const dy = ARENA.y + 30 + ((i * 97) % (ARENA.h - 60));
    if (theme.decor === 'star') star(ctx, dx, dy, 5, theme.accent);
    else if (theme.decor === 'leaf') {
      ctx.beginPath();
      ctx.ellipse(dx, dy, 9, 4, 0.6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(dx, dy, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
  // Arena border.
  ctx.strokeStyle = '#f6ead2';
  ctx.lineWidth = 4;
  ctx.strokeRect(ARENA.x, ARENA.y, ARENA.w, ARENA.h);
  // Bonus zone ring.
  if (g.bonusZone && g.bonusZone.active) {
    const z = g.bonusZone;
    ctx.save();
    ctx.strokeStyle = '#ffd94a';
    ctx.lineWidth = 5;
    ctx.setLineDash([18, 12]);
    ctx.globalAlpha = 0.75 + 0.25 * Math.sin(time * 6);
    ctx.beginPath();
    ctx.arc(z.x, z.y, z.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffd94a';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ZONA BONUS ×2', z.x, z.y - z.r - 10);
    ctx.restore();
  }
}

function drawPlayer(ctx, g, time) {
  const p = g.player;
  if (g.state === 'gameover') return;
  const blink = p.invuln > 0 && Math.floor(time * 12) % 2 === 0;
  ctx.save();
  if (blink) ctx.globalAlpha = 0.45;
  const squash = p.wobble > 0 ? 1 + Math.sin((p.wobble / 0.18) * Math.PI) * 0.12 : 1;
  ctx.translate(p.x, p.y);
  ctx.scale(squash, 1 / squash);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, p.r * 0.85, p.r * 0.9, p.r * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();
  // Dash streak.
  if (p.dashTime > 0) {
    ctx.strokeStyle = 'rgba(246,234,210,0.7)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-p.dashDx * 46, -p.dashDy * 46);
    ctx.lineTo(0, 0);
    ctx.stroke();
  }
  // Magnet radius.
  if (p.magnetTime > 0) {
    ctx.strokeStyle = 'rgba(255,217,74,0.5)';
    ctx.setLineDash([6, 8]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, p.pickupRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // Shield ring.
  if (p.shield) {
    ctx.strokeStyle = '#5aa9ff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, p.r + 8 + Math.sin(time * 5) * 2, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Body: white fill, THICK ink outline — the player signature.
  ctx.beginPath();
  ctx.arc(0, 0, p.r, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#221d16';
  ctx.stroke();
  // Shape-color inner ring.
  ctx.beginPath();
  ctx.arc(0, 0, p.r - 7, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = SHAPE_COLORS[p.shape];
  ctx.stroke();
  // Glyph.
  glyph(ctx, p.shape, 0, 2, p.r * 0.62, SHAPE_DARK[p.shape]);
  // Face: two eyes above the glyph.
  ctx.fillStyle = '#221d16';
  ctx.beginPath();
  ctx.arc(-p.r * 0.32, -p.r * 0.52, 3.2, 0, Math.PI * 2);
  ctx.arc(p.r * 0.32, -p.r * 0.52, 3.2, 0, Math.PI * 2);
  ctx.fill();
  // Star badge (top-right): "this is YOU".
  star(ctx, p.r * 0.72, -p.r * 0.72, 8, '#f2a541');
  ctx.restore();
  // Morph cooldown arc above the player.
  if (p.morphCd > 0) {
    ctx.save();
    ctx.strokeStyle = 'rgba(246,234,210,0.85)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r + 14, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * (1 - p.morphCd / p.morphCdMax)));
    ctx.stroke();
    ctx.restore();
  }
}

function drawEnemy(ctx, g, e, time) {
  const isBoss = e.type === TYPES.BOSS;
  const isGolden = e.type === TYPES.GOLDEN;
  ctx.save();
  ctx.translate(e.x, e.y);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, e.r * 0.85, e.r * 0.9, e.r * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();
  // Body.
  ctx.beginPath();
  ctx.arc(0, 0, e.r, 0, Math.PI * 2);
  if (isGolden) {
    ctx.fillStyle = '#ffd94a';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#8a6d00';
    ctx.stroke();
    // Sparkle.
    ctx.fillStyle = '#ffffff';
    star(ctx, e.r * 0.5, -e.r * 0.5, 6 + Math.sin(time * 8) * 2, '#ffffff');
  } else if (isBoss) {
    ctx.fillStyle = SHAPE_COLORS[e.shape];
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#221d16';
    ctx.stroke();
  } else if (e.shape === PAPER) {
    // Paper enemy: PLAIN pale disc, thin teal outline, NO face, smaller.
    ctx.fillStyle = '#efe0bd';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#1f8a7a';
    ctx.stroke();
  } else {
    ctx.fillStyle = SHAPE_COLORS[e.shape];
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#221d16';
    ctx.stroke();
  }
  // Type markers.
  if (e.type === TYPES.SPLITTER) {
    ctx.beginPath();
    ctx.arc(0, 0, e.r * 0.55, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(34,29,22,0.6)';
    ctx.stroke();
  } else if (e.type === TYPES.SHOOTER) {
    ctx.fillStyle = '#221d16';
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (e.type === TYPES.DODGER) {
    ctx.strokeStyle = 'rgba(34,29,22,0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-e.r - 8, -6);
    ctx.lineTo(-e.r - 16, -6);
    ctx.moveTo(-e.r - 8, 6);
    ctx.lineTo(-e.r - 16, 6);
    ctx.stroke();
  } else if (e.type === TYPES.BOUNCER) {
    ctx.fillStyle = 'rgba(34,29,22,0.7)';
    ctx.beginPath();
    ctx.moveTo(e.r * 0.55, 0);
    ctx.lineTo(e.r * 0.2, -5);
    ctx.lineTo(e.r * 0.2, 5);
    ctx.closePath();
    ctx.fill();
  }
  // Glyph (boss glyph is bigger).
  const gs = isBoss ? e.r * 0.6 : e.r * 0.62;
  glyph(ctx, e.shape, 0, 1, gs, isGolden ? '#8a6d00' : SHAPE_DARK[e.shape]);
  // Boss crown.
  if (isBoss) {
    ctx.fillStyle = '#ffd94a';
    ctx.strokeStyle = '#8a6d00';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-e.r * 0.5, -e.r * 0.85);
    ctx.lineTo(-e.r * 0.5, -e.r * 1.25);
    ctx.lineTo(-e.r * 0.25, -e.r * 0.95);
    ctx.lineTo(0, -e.r * 1.3);
    ctx.lineTo(e.r * 0.25, -e.r * 0.95);
    ctx.lineTo(e.r * 0.5, -e.r * 1.25);
    ctx.lineTo(e.r * 0.5, -e.r * 0.85);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawOrbs(ctx, g) {
  for (const o of g.orbs) {
    ctx.save();
    ctx.translate(o.x, o.y);
    ctx.beginPath();
    ctx.arc(0, 0, o.r, 0, Math.PI * 2);
    ctx.fillStyle = SHAPE_COLORS[o.shape];
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#221d16';
    ctx.stroke();
    glyph(ctx, o.shape, 0, 0, o.r * 0.7, SHAPE_DARK[o.shape]);
    ctx.restore();
  }
}

function drawPowerups(ctx, g, time) {
  for (const p of g.powerups) {
    const info = POWERUP_INFO[p.kind];
    const bob = Math.sin(p.bob) * 3;
    ctx.save();
    ctx.translate(p.x, p.y + bob);
    ctx.globalAlpha = p.life < 2 ? (Math.floor(time * 6) % 2 === 0 ? 0.4 : 1) : 1;
    ctx.beginPath();
    ctx.arc(0, 0, p.r, 0, Math.PI * 2);
    ctx.fillStyle = info.color;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#221d16';
    ctx.stroke();
    ctx.fillStyle = '#221d16';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const symbol = { shield: '◈', heart: '♥', magnet: '◎', slow: '◔', star: '★' }[p.kind];
    ctx.fillText(symbol, 0, 1);
    ctx.restore();
  }
  ctx.textBaseline = 'alphabetic';
}

function drawParticles(ctx, g) {
  for (const pt of g.particles) {
    const a = Math.max(0, pt.life / pt.maxLife);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = pt.color;
    ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
    ctx.restore();
  }
  for (const pop of g.popups) {
    const a = Math.max(0, pop.life / pop.maxLife);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = pop.color;
    ctx.font = `bold ${pop.size}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(pop.text, pop.x, pop.y);
    ctx.restore();
  }
}

function drawHUD(ctx, g) {
  const theme = themeForWave(g.wave);
  // Top strip.
  ctx.fillStyle = 'rgba(20,15,10,0.92)';
  ctx.fillRect(0, 0, VIEW_W, 88);
  ctx.fillStyle = theme.accent;
  ctx.fillRect(0, 88, VIEW_W, 4);
  // Lives (top-left hearts).
  for (let i = 0; i < g.player.maxLives; i++) {
    heart(ctx, 36 + i * 34, 44, 13, i < g.player.lives ? '#ff5a7a' : 'rgba(255,255,255,0.18)');
  }
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('NYAWA', 30, 76);
  // Score (top-center).
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('SKOR', VIEW_W / 2, 26);
  ctx.font = 'bold 40px sans-serif';
  ctx.fillStyle = '#ffd94a';
  ctx.fillText(String(g.score).replace(/\B(?=(\d{3})+(?!\d))/g, '.'), VIEW_W / 2, 66);
  // Boss HP bar (computed before the combo so the combo can move down
  // when the bar is showing).
  const boss = g.enemies.find((e) => e.type === TYPES.BOSS);
  // Combo under the score — drawn just inside the arena so it never
  // collides with the top strip or the arena border; pushed lower when
  // the boss bar is showing.
  if (g.combo > 1) {
    const cw = 150;
    const frac = Math.max(0, g.comboTimer / g.comboWindow);
    const comboY = boss ? 152 : 120;
    ctx.fillStyle = '#f2a541';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(`KOMBO ×${g.combo}`, VIEW_W / 2, comboY);
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(VIEW_W / 2 - cw / 2, comboY + 6, cw, 6);
    ctx.fillStyle = '#f2a541';
    ctx.fillRect(VIEW_W / 2 - cw / 2, comboY + 6, cw * frac, 6);
  }
  // Wave (top-right).
  ctx.textAlign = 'right';
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(`GELOMBANG ${g.wave}`, VIEW_W - 30, 30);
  ctx.font = 'bold 15px sans-serif';
  ctx.fillStyle = theme.accent;
  ctx.fillText(`Tema: ${theme.name}  •  Rekor: ${g.best}`, VIEW_W - 30, 56);
  ctx.fillStyle = '#f6ead2';
  ctx.font = '15px sans-serif';
  ctx.fillText(g.muted ? 'Suara: MATI (M)' : 'Suara: HIDUP (M)', VIEW_W - 30, 78);
  // Boss HP bar.
  if (boss) {
    const bw = 320;
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    rr(ctx, VIEW_W / 2 - bw / 2, 118, bw, 20, 10);
    ctx.fill();
    ctx.fillStyle = '#e0393e';
    rr(ctx, VIEW_W / 2 - bw / 2 + 3, 121, (bw - 6) * (boss.hp / 6), 14, 7);
    ctx.fill();
    ctx.fillStyle = '#f6ead2';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('👑 RAJA — kalahkan dengan bentuk yang mengalahkannya!', VIEW_W / 2, 112);
  }
  // Active power-up effects (left, inside the arena below the border).
  let ey = 124;
  const effects = [];
  if (g.player.shield) effects.push(['◈ PERISAI', '#5aa9ff']);
  if (g.player.magnetTime > 0) effects.push([`◎ MAGNET ${Math.ceil(g.player.magnetTime)}d`, '#ffd94a']);
  if (g.player.slowTime > 0) effects.push([`◔ LAMBAT ${Math.ceil(g.player.slowTime)}d`, '#b78cff']);
  if (g.player.starTime > 0) effects.push([`★ KOMBO KUNCI ${Math.ceil(g.player.starTime)}d`, '#ff9d2e']);
  ctx.textAlign = 'left';
  for (const [label, color] of effects) {
    ctx.fillStyle = color;
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(label, 30, ey);
    ey += 22;
  }
  // Morph buttons (bottom-left).
  const btnY = VIEW_H - 66;
  for (let i = 0; i < 3; i++) {
    const bx = 30 + i * 112;
    const active = g.player.shape === i;
    ctx.fillStyle = active ? SHAPE_COLORS[i] : 'rgba(246,234,210,0.14)';
    rr(ctx, bx, btnY, 102, 52, 10);
    ctx.fill();
    ctx.lineWidth = active ? 4 : 2;
    ctx.strokeStyle = active ? '#221d16' : 'rgba(246,234,210,0.5)';
    ctx.stroke();
    glyph(ctx, i, bx + 24, btnY + 26, 15, active ? '#221d16' : '#f6ead2');
    ctx.fillStyle = active ? '#221d16' : '#f6ead2';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(SHAPE_NAMES[i], bx + 46, btnY + 22);
    ctx.font = '12px sans-serif';
    ctx.fillText(`${i + 1} / ${['J', 'K', 'L'][i]}`, bx + 46, btnY + 40);
    // Cooldown shade.
    if (active && g.player.morphCd > 0) {
      const frac = g.player.morphCd / g.player.morphCdMax;
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      rr(ctx, bx, btnY, 102 * frac, 52, 10);
      ctx.fill();
    }
  }
  // Dash button (bottom-right).
  const dashFrac = g.player.dashCd > 0 ? 1 - g.player.dashCd / g.player.dashCdMax : 1;
  ctx.fillStyle = 'rgba(246,234,210,0.14)';
  rr(ctx, VIEW_W - 210, btnY, 180, 52, 10);
  ctx.fill();
  ctx.fillStyle = '#1f8a7a';
  rr(ctx, VIEW_W - 210, btnY, 180 * dashFrac, 52, 10);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(g.player.dashCd > 0 ? 'DASH…' : 'DASH — Spasi', VIEW_W - 120, btnY + 32);
  // Hints.
  ctx.fillStyle = 'rgba(246,234,210,0.65)';
  ctx.font = '13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Gerak: WASD / panah / seret mouse  •  P jeda  •  R mulai ulang', VIEW_W / 2, VIEW_H - 12);
  ctx.textAlign = 'left';
}

function drawBanner(ctx, g) {
  if (!g.banner || g.banner.t <= 0) return;
  if (g.state === 'gameover') return; // the game-over screen has its own reason line
  const a = Math.min(1, g.banner.t);
  ctx.save();
  ctx.globalAlpha = a;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd94a';
  ctx.font = 'bold 52px sans-serif';
  ctx.fillText(g.banner.text, VIEW_W / 2, 330);
  if (g.banner.sub) {
    ctx.fillStyle = '#f6ead2';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(g.banner.sub, VIEW_W / 2, 368);
  }
  ctx.restore();
}

function drawTitle(ctx, g) {
  ctx.fillStyle = 'rgba(20,15,10,0.72)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd94a';
  ctx.font = 'bold 96px sans-serif';
  ctx.fillText('BENTUK!', VIEW_W / 2, 170);
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('Arena Tiga Jurus — v2', VIEW_W / 2, 214);
  // Rule glyphs with arrows.
  const cy = 300;
  const xs = [VIEW_W / 2 - 260, VIEW_W / 2, VIEW_W / 2 + 260];
  const order = [ROCK, SCISSORS, PAPER];
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(xs[i], cy, 52, 0, Math.PI * 2);
    ctx.fillStyle = SHAPE_COLORS[order[i]];
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#221d16';
    ctx.stroke();
    glyph(ctx, order[i], xs[i], cy, 30, SHAPE_DARK[order[i]]);
    ctx.fillStyle = '#f6ead2';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(SHAPE_NAMES[order[i]], xs[i], cy + 84);
  }
  ctx.fillStyle = '#f2a541';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('BATU > GUNTING > KERTAS > BATU', VIEW_W / 2, 420);
  ctx.fillStyle = '#f6ead2';
  ctx.font = '20px sans-serif';
  ctx.fillText('Sentuh musuh dengan bentuk yang MENGALAHKANNYA. Bentuk sama = mental. Bentuk kalah = nyawa hilang.', VIEW_W / 2, 456);
  ctx.font = 'bold 19px sans-serif';
  ctx.fillStyle = '#5aa9ff';
  ctx.fillText('BARU di v2: ♫ musik latar  •  kartu peningkatan tiap gelombang  •  power-up  •  5 musuh baru  •  Zona Bonus ×2', VIEW_W / 2, 492);
  ctx.fillStyle = '#f6ead2';
  ctx.font = '18px sans-serif';
  ctx.fillText('Gerak: WASD / panah / seret  •  Morph: 1-2-3 / J-K-L / klik tombol  •  Dash: Spasi  •  P jeda  •  M suara  •  R ulang', VIEW_W / 2, 528);
  if (g.best > 0) {
    ctx.fillStyle = '#ffd94a';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(`Rekor: ${g.best}`, VIEW_W / 2, 562);
  }
  ctx.fillStyle = '#ffd94a';
  ctx.font = 'bold 30px sans-serif';
  const pulse = 0.75 + 0.25 * Math.sin(g.time * 4);
  ctx.globalAlpha = pulse;
  ctx.fillText('Tekan ENTER atau klik untuk mulai', VIEW_W / 2, 626);
  ctx.globalAlpha = 1;
}

function drawUpgrade(ctx, g) {
  ctx.fillStyle = 'rgba(20,15,10,0.78)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd94a';
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText(`GELOMBANG ${g.wave} BERSIH!  +${TUNE.clearBonus * g.wave}`, VIEW_W / 2, 150);
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('Pilih 1 peningkatan (tombol 1-3 atau klik kartu):', VIEW_W / 2, 196);
  const cw = 300;
  const ch = 250;
  const gap = 40;
  const total = cw * 3 + gap * 2;
  const x0 = (VIEW_W - total) / 2;
  const y0 = 250;
  g.upgradeChoices.forEach((u, i) => {
    const x = x0 + i * (cw + gap);
    const hover = g.upgradeHover === i;
    ctx.fillStyle = hover ? '#f6ead2' : '#2a2118';
    rr(ctx, x, y0, cw, ch, 16);
    ctx.fill();
    ctx.lineWidth = hover ? 5 : 3;
    ctx.strokeStyle = '#f2a541';
    ctx.stroke();
    ctx.fillStyle = hover ? '#221d16' : '#ffd94a';
    ctx.font = 'bold 56px sans-serif';
    ctx.fillText(u.icon, x + cw / 2, y0 + 84);
    ctx.font = 'bold 22px sans-serif';
    ctx.fillStyle = hover ? '#221d16' : '#f6ead2';
    ctx.fillText(u.name, x + cw / 2, y0 + 130);
    ctx.font = '18px sans-serif';
    ctx.fillStyle = hover ? '#3a3128' : 'rgba(246,234,210,0.85)';
    const words = u.desc.split(' ');
    let line = '';
    let ly = y0 + 168;
    for (const w of words) {
      if ((line + ' ' + w).trim().length > 26) {
        ctx.fillText(line.trim(), x + cw / 2, ly);
        ly += 24;
        line = w;
      } else {
        line += ' ' + w;
      }
    }
    if (line.trim()) ctx.fillText(line.trim(), x + cw / 2, ly);
    ctx.fillStyle = '#f2a541';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(`[ ${i + 1} ]`, x + cw / 2, y0 + ch - 22);
  });
  ctx.fillStyle = 'rgba(246,234,210,0.7)';
  ctx.font = '17px sans-serif';
  ctx.fillText(`Skor ${g.score}  •  Nyawa ${g.player.lives}/${g.player.maxLives}  •  Gelombang berikut: ${g.wave + 1}`, VIEW_W / 2, 560);
}

function drawPaused(ctx, g) {
  ctx.fillStyle = 'rgba(20,15,10,0.7)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 64px sans-serif';
  ctx.fillText('JEDA', VIEW_W / 2, 320);
  ctx.font = '22px sans-serif';
  ctx.fillText(g.autopaused ? 'Jeda otomatis — tab berpindah. Klik atau tekan P untuk lanjut.' : 'P lanjutkan  •  R mulai ulang  •  M suara', VIEW_W / 2, 368);
}

function drawGameOver(ctx, g) {
  ctx.fillStyle = 'rgba(20,15,10,0.78)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#e0393e';
  ctx.font = 'bold 72px sans-serif';
  ctx.fillText('GAME OVER', VIEW_W / 2, 240);
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(g.deathReason || 'Nyawamu habis!', VIEW_W / 2, 292);
  ctx.fillStyle = '#ffd94a';
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText(`SKOR AKHIR  ${g.score}`, VIEW_W / 2, 372);
  ctx.fillStyle = '#f6ead2';
  ctx.font = '24px sans-serif';
  ctx.fillText(`Gelombang ${g.wave}  •  Kombo terbaik ×${g.bestCombo}`, VIEW_W / 2, 414);
  if (g.newBest) {
    ctx.fillStyle = '#ffd94a';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('★ REKOR BARU! ★', VIEW_W / 2, 462);
  }
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 26px sans-serif';
  const pulse = 0.75 + 0.25 * Math.sin(g.time * 4);
  ctx.globalAlpha = pulse;
  ctx.fillText('Tekan R untuk main lagi', VIEW_W / 2, 530);
  ctx.globalAlpha = 1;
}

export function render(ctx, g) {
  ctx.save();
  // Screen shake.
  if (g.shake > 0) {
    const s = g.shake;
    ctx.translate((Math.random() - 0.5) * s * 2, (Math.random() - 0.5) * s * 2);
  }
  // Low-life red vignette pulse.
  drawBackground(ctx, g, g.time);
  drawPowerups(ctx, g, g.time);
  for (const e of g.enemies) drawEnemy(ctx, g, e, g.time);
  drawOrbs(ctx, g);
  drawPlayer(ctx, g, g.time);
  drawParticles(ctx, g);
  if (g.state !== 'title') drawHUD(ctx, g);
  drawBanner(ctx, g);
  if (g.player.lives <= 1 && g.state === 'playing') {
    ctx.save();
    ctx.globalAlpha = 0.12 + 0.08 * Math.sin(g.time * 5);
    ctx.fillStyle = '#e0393e';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx.restore();
  }
  if (g.state === 'title') drawTitle(ctx, g);
  else if (g.state === 'upgrade') drawUpgrade(ctx, g);
  else if (g.state === 'paused') drawPaused(ctx, g);
  else if (g.state === 'gameover') drawGameOver(ctx, g);
  ctx.restore();
}
