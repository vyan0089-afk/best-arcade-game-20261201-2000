// BENTUK! — semua gambar: latar, glyph bentuk, entitas, HUD, banner.
// Satu tugas: menggambar keadaan game ke canvas 960x540.
import { ARENA, FORM_COLOR, FORM_ID, PALETTE, VIEW } from './config.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

// Glyph bentuk vektor (bukan emoji): terbaca besar maupun kecil.
export function drawFormGlyph(ctx, form, x, y, s, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (form === 'rock') {
    // Batu: segi-tujuh membulat dengan garis faset.
    ctx.fillStyle = color;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = Math.max(2, s * 0.07);
    ctx.beginPath();
    const n = 7;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
      const r = s * (i % 2 === 0 ? 1 : 0.86);
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(30,27,22,0.35)';
    ctx.lineWidth = Math.max(1.5, s * 0.05);
    ctx.beginPath();
    ctx.moveTo(-s * 0.4, -s * 0.1);
    ctx.lineTo(0, s * 0.25);
    ctx.lineTo(s * 0.45, -s * 0.2);
    ctx.stroke();
  } else if (form === 'scissors') {
    // Gunting: dua bilah menyilang + dua lubang jari.
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(3, s * 0.16);
    ctx.beginPath();
    ctx.moveTo(-s * 0.55, s * 0.75);
    ctx.lineTo(s * 0.6, -s * 0.7);
    ctx.moveTo(s * 0.55, s * 0.75);
    ctx.lineTo(-s * 0.6, -s * 0.7);
    ctx.stroke();
    ctx.fillStyle = PALETTE.white;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = Math.max(2, s * 0.06);
    circle(ctx, -s * 0.42, s * 0.62, s * 0.2);
    ctx.fill();
    ctx.stroke();
    circle(ctx, s * 0.42, s * 0.62, s * 0.2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    circle(ctx, 0, 0, s * 0.09);
    ctx.fill();
  } else {
    // Kertas: lembar putih, sudut terlipat, dua garis tulisan.
    ctx.fillStyle = PALETTE.white;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2, s * 0.07);
    const w = s * 1.15;
    const h = s * 1.4;
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    ctx.lineTo(w / 2 - s * 0.3, -h / 2);
    ctx.lineTo(w / 2, -h / 2 + s * 0.3);
    ctx.lineTo(w / 2, h / 2);
    ctx.lineTo(-w / 2, h / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E9DFC8';
    ctx.beginPath();
    ctx.moveTo(w / 2 - s * 0.3, -h / 2);
    ctx.lineTo(w / 2, -h / 2 + s * 0.3);
    ctx.lineTo(w / 2 - s * 0.3, -h / 2 + s * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = Math.max(1.5, s * 0.06);
    ctx.beginPath();
    ctx.moveTo(-w / 2 + s * 0.25, -s * 0.1);
    ctx.lineTo(w / 2 - s * 0.25, -s * 0.1);
    ctx.moveTo(-w / 2 + s * 0.25, s * 0.3);
    ctx.lineTo(w / 2 - s * 0.25, s * 0.3);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHeart(ctx, x, y, s, filled) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s / 16, s / 16);
  ctx.beginPath();
  ctx.moveTo(0, 5);
  ctx.bezierCurveTo(-9, -3, -5, -10, 0, -5);
  ctx.bezierCurveTo(5, -10, 9, -3, 0, 5);
  ctx.closePath();
  ctx.fillStyle = filled ? '#D9432F' : 'rgba(30,27,22,0.18)';
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();
}

export function drawBackground(ctx, t) {
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  // Pola titik halus di arena.
  ctx.fillStyle = 'rgba(30,27,22,0.05)';
  for (let y = ARENA.y + 18; y < ARENA.y + ARENA.h; y += 36) {
    for (let x = ARENA.x + 18; x < ARENA.x + ARENA.w; x += 36) {
      circle(ctx, x, y, 2);
      ctx.fill();
    }
  }
  // Bingkai arena.
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  rr(ctx, ARENA.x - 4, ARENA.y - 4, ARENA.w + 8, ARENA.h + 8, 10);
  ctx.stroke();
  // Garis tengah halus (arena terbagi dua, membantu membaca posisi).
  ctx.strokeStyle = 'rgba(30,27,22,0.10)';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 10]);
  ctx.beginPath();
  ctx.moveTo(VIEW.w / 2, ARENA.y + 4);
  ctx.lineTo(VIEW.w / 2, ARENA.y + ARENA.h - 4);
  ctx.stroke();
  ctx.setLineDash([]);
  void t;
}

export function drawEnemy(ctx, e) {
  ctx.save();
  if (e.kind === 'golden') {
    // Cincin emas berdenyut.
    const pulse = 1 + 0.15 * Math.sin(e.age * 8);
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 3;
    circle(ctx, e.x, e.y, (e.radius + 7) * pulse);
    ctx.stroke();
  }
  if (e.kind === 'boss') {
    ctx.fillStyle = 'rgba(30,27,22,0.15)';
    circle(ctx, e.x, e.y + 6, e.radius + 6);
    ctx.fill();
    // Mahkota raja.
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.moveTo(e.x - 26, e.y - e.radius - 14);
    ctx.lineTo(e.x - 13, e.y - e.radius - 30);
    ctx.lineTo(e.x, e.y - e.radius - 16);
    ctx.lineTo(e.x + 13, e.y - e.radius - 30);
    ctx.lineTo(e.x + 26, e.y - e.radius - 14);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  // Cakram badan + glyph.
  ctx.fillStyle = e.kind === 'golden' ? '#FFF3C4' : PALETTE.paper;
  circle(ctx, e.x, e.y, e.radius);
  ctx.fill();
  ctx.strokeStyle = e.flash > 0 ? PALETTE.gold : FORM_COLOR[e.form];
  ctx.lineWidth = e.kind === 'boss' ? 5 : 3.5;
  ctx.stroke();
  drawFormGlyph(ctx, e.form, e.x, e.y, e.radius * 0.62, FORM_COLOR[e.form]);
  if (e.kind === 'boss') {
    // Bilah HP raja.
    const w = 84;
    ctx.fillStyle = 'rgba(30,27,22,0.25)';
    rr(ctx, e.x - w / 2, e.y + e.radius + 12, w, 9, 4);
    ctx.fill();
    ctx.fillStyle = '#D9432F';
    rr(ctx, e.x - w / 2, e.y + e.radius + 12, (w * e.hp) / 5, 9, 4);
    ctx.fill();
  }
  ctx.restore();
}

export function drawPlayer(ctx, p, t) {
  ctx.save();
  // Bayangan.
  ctx.fillStyle = 'rgba(30,27,22,0.18)';
  circle(ctx, p.x, p.y + 5, 20);
  ctx.fill();
  // Berkedip saat kebal: transparan, bukan hilang — pemain harus tetap
  // terlihat (screenshot maupun saat bermain).
  const alpha = p.invuln > 0 && Math.floor(t * 7) % 2 === 0 ? 0.35 : 1;
  ctx.globalAlpha = alpha;
  {
    // Cakram putih + cincin warna bentuk + glyph.
    ctx.fillStyle = PALETTE.white;
    circle(ctx, p.x, p.y, 22);
    ctx.fill();
    ctx.strokeStyle = FORM_COLOR[p.form];
    ctx.lineWidth = 4;
    ctx.stroke();
    drawFormGlyph(ctx, p.form, p.x, p.y, 13, FORM_COLOR[p.form]);
    // Busur cooldown morph.
    if (p.morphCooldown > 0) {
      ctx.strokeStyle = 'rgba(30,27,22,0.45)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 27, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * (1 - p.morphCooldown / 0.6)));
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

export function drawParticles(ctx, particles) {
  for (const pt of particles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.translate(pt.x, pt.y);
    ctx.rotate(pt.rot);
    ctx.fillRect(-pt.size / 2, -pt.size / 2, pt.size, pt.size);
    ctx.restore();
  }
}

export function drawPopups(ctx, popups) {
  ctx.save();
  ctx.textAlign = 'center';
  for (const p of popups) {
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.font = `800 ${p.big ? 26 : 17}px system-ui, sans-serif`;
    ctx.fillStyle = p.color;
    ctx.strokeStyle = PALETTE.paper;
    ctx.lineWidth = 4;
    ctx.strokeText(p.text, p.x, p.y);
    ctx.fillText(p.text, p.x, p.y);
  }
  ctx.restore();
}

export function drawHud(ctx, s) {
  ctx.save();
  ctx.textBaseline = 'alphabetic';
  // Nyawa (kiri atas).
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '800 13px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('NYAWA', 20, 26);
  for (let i = 0; i < 3; i++) {
    drawHeart(ctx, 76 + i * 26, 21, 15, i < s.lives);
  }
  // Skor (tengah atas).
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '800 13px system-ui, sans-serif';
  ctx.fillText('SKOR', VIEW.w / 2, 22);
  ctx.font = '900 34px system-ui, sans-serif';
  ctx.fillText(String(s.score), VIEW.w / 2, 54);
  if (s.comboMult > 1) {
    ctx.fillStyle = '#D9432F';
    ctx.font = '900 16px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`KOMBO x${s.comboMult}`, VIEW.w / 2 + 84, 50);
  }
  // Gelombang (kanan atas).
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '800 13px system-ui, sans-serif';
  ctx.fillText('GELOMBANG', VIEW.w - 20, 26);
  ctx.font = '900 30px system-ui, sans-serif';
  ctx.fillText(String(s.wave), VIEW.w - 20, 54);
  // Bilah bawah: bentukmu + tombol morph + dash.
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '800 13px system-ui, sans-serif';
  ctx.fillText('BENTUKMU', 20, 500);
  drawFormGlyph(ctx, s.player.form, 66, 522, 15, FORM_COLOR[s.player.form]);
  ctx.font = '900 15px system-ui, sans-serif';
  ctx.fillText(FORM_ID[s.player.form], 88, 527);
  // Tombol morph.
  const labels = [
    { form: 'rock', key: '1 / J' },
    { form: 'scissors', key: '2 / K' },
    { form: 'paper', key: '3 / L' },
  ];
  let bx = 322;
  for (const b of labels) {
    const active = s.player.form === b.form;
    const cd = active && s.player.morphCooldown > 0;
    ctx.fillStyle = active ? FORM_COLOR[b.form] : 'rgba(30,27,22,0.10)';
    rr(ctx, bx, 486, 102, 44, 8);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    drawFormGlyph(ctx, b.form, bx + 20, 508, 11, active ? PALETTE.white : FORM_COLOR[b.form]);
    ctx.fillStyle = active ? PALETTE.white : PALETTE.ink;
    ctx.font = '900 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(FORM_ID[b.form], bx + 38, 504);
    ctx.font = '700 11px system-ui, sans-serif';
    ctx.fillStyle = active ? 'rgba(255,255,255,0.85)' : 'rgba(30,27,22,0.6)';
    ctx.fillText(cd ? '...' : b.key, bx + 38, 520);
    bx += 108;
  }
  // Dash (kanan bawah).
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '800 13px system-ui, sans-serif';
  ctx.fillText('DASH', VIEW.w - 20, 500);
  const dashReady = s.player.dashCooldown <= 0;
  ctx.fillStyle = dashReady ? '#0E7C7B' : 'rgba(30,27,22,0.18)';
  rr(ctx, VIEW.w - 120, 506, 100, 24, 6);
  ctx.fill();
  ctx.fillStyle = dashReady ? PALETTE.white : 'rgba(30,27,22,0.55)';
  ctx.font = '900 13px system-ui, sans-serif';
  ctx.fillText(dashReady ? 'SPACE — SIAP' : 'SPACE — ...', VIEW.w - 26, 523);
  ctx.restore();
}

export function drawBanner(ctx, text, sub, color) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(247,234,215,0.92)';
  const w = Math.min(620, 60 + text.length * 15);
  rr(ctx, VIEW.w / 2 - w / 2, 210, w, sub ? 96 : 64, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = color || PALETTE.ink;
  ctx.font = '900 30px system-ui, sans-serif';
  ctx.fillText(text, VIEW.w / 2, 248);
  if (sub) {
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 16px system-ui, sans-serif';
    ctx.fillText(sub, VIEW.w / 2, 278);
  }
  ctx.restore();
}

export function drawTitle(ctx, best) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '900 84px system-ui, sans-serif';
  ctx.fillText('BENTUK!', VIEW.w / 2, 190);
  ctx.font = '800 20px system-ui, sans-serif';
  ctx.fillStyle = '#0E7C7B';
  ctx.fillText('ARENA TIGA JURUS', VIEW.w / 2, 222);
  // Tiga glyph berdampingan.
  drawFormGlyph(ctx, 'rock', VIEW.w / 2 - 90, 268, 26, FORM_COLOR.rock);
  ctx.font = '900 26px system-ui, sans-serif';
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText('>', VIEW.w / 2 - 48, 277);
  drawFormGlyph(ctx, 'scissors', VIEW.w / 2, 268, 26, FORM_COLOR.scissors);
  ctx.fillText('>', VIEW.w / 2 + 48, 277);
  drawFormGlyph(ctx, 'paper', VIEW.w / 2 + 90, 268, 26, FORM_COLOR.paper);
  // Kotak satu aturan.
  ctx.fillStyle = 'rgba(30,27,22,0.08)';
  rr(ctx, VIEW.w / 2 - 330, 300, 660, 74, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '800 19px system-ui, sans-serif';
  ctx.fillText('Bentukmu harus MENGALAHKAN bentuk musuh yang menyentuhmu.', VIEW.w / 2, 328);
  ctx.font = '700 16px system-ui, sans-serif';
  ctx.fillStyle = 'rgba(30,27,22,0.75)';
  ctx.fillText('BATU menghancurkan GUNTING  •  GUNTING memotong KERTAS  •  KERTAS membungkus BATU', VIEW.w / 2, 354);
  // Kontrol.
  ctx.font = '700 15px system-ui, sans-serif';
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText('GERAK: WASD / panah      MORPH: 1-2-3 atau J-K-L / klik tombol      DASH: Space', VIEW.w / 2, 408);
  ctx.fillText('PAUSE: P      SUARA: M      ULANG INSTAN: R', VIEW.w / 2, 432);
  if (best > 0) {
    ctx.font = '900 17px system-ui, sans-serif';
    ctx.fillStyle = '#D9432F';
    ctx.fillText(`SKOR TERBAIK: ${best}`, VIEW.w / 2, 466);
  }
  ctx.font = '900 22px system-ui, sans-serif';
  ctx.fillStyle = '#0E7C7B';
  const blink = Math.floor(Date.now() / 500) % 2 === 0;
  if (blink) ctx.fillText('TEKAN ENTER ATAU KLIK UNTUK MULAI', VIEW.w / 2, 510);
  ctx.restore();
}

export function drawGameOver(ctx, s) {
  ctx.save();
  ctx.fillStyle = 'rgba(30,27,22,0.55)';
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#D9432F';
  ctx.font = '900 64px system-ui, sans-serif';
  ctx.fillText('GAME OVER', VIEW.w / 2, 180);
  if (s.lastDeath) {
    ctx.fillStyle = PALETTE.paper;
    ctx.font = '800 20px system-ui, sans-serif';
    ctx.fillText(s.lastDeath, VIEW.w / 2, 214);
  }
  ctx.fillStyle = PALETTE.paper;
  ctx.font = '800 15px system-ui, sans-serif';
  ctx.fillText('SKOR AKHIR', VIEW.w / 2, 268);
  ctx.font = '900 72px system-ui, sans-serif';
  ctx.fillText(String(s.score), VIEW.w / 2, 336);
  ctx.font = '700 17px system-ui, sans-serif';
  ctx.fillText(`GELOMBANG ${s.wave}  •  SKOR TERBAIK ${Math.max(s.best, s.score)}`, VIEW.w / 2, 372);
  if (s.score > 0 && s.score >= s.best) {
    ctx.fillStyle = '#F2C200';
    ctx.font = '900 20px system-ui, sans-serif';
    ctx.fillText('★ REKOR BARU! ★', VIEW.w / 2, 404);
  }
  ctx.fillStyle = PALETTE.paper;
  ctx.font = '900 20px system-ui, sans-serif';
  const blink = Math.floor(Date.now() / 500) % 2 === 0;
  if (blink) ctx.fillText('TEKAN R UNTUK MAIN LAGI', VIEW.w / 2, 452);
  ctx.restore();
}

export function drawPaused(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(30,27,22,0.5)';
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.paper;
  ctx.font = '900 48px system-ui, sans-serif';
  ctx.fillText('JEDA', VIEW.w / 2, 260);
  ctx.font = '700 17px system-ui, sans-serif';
  ctx.fillText('Tekan P untuk lanjut  •  R untuk ulang', VIEW.w / 2, 296);
  ctx.restore();
}
