// BENTUK! — tuning + palette. Satu tempat untuk semua konstanta game.
export const VIEW = { w: 960, h: 540 };
export const ARENA = { x: 16, y: 70, w: 928, h: 394 };

export const PALETTE = {
  paper: '#F7EAD7', // krem kertas (latar)
  ink: '#1E1B16', // tinta (teks + garis)
  rock: '#E8A33D', // amber — BATU
  scissors: '#D9432F', // merah — GUNTING
  paperForm: '#0E7C7B', // teal — KERTAS
  white: '#FFFFFF',
  gold: '#F2C200', // emas — musuh emas
};

export const FORMS = ['rock', 'scissors', 'paper'];
export const FORM_ID = { rock: 'BATU', scissors: 'GUNTING', paper: 'KERTAS' };
export const FORM_COLOR = { rock: '#E8A33D', scissors: '#D9432F', paper: '#0E7C7B' };
// BEATS[a] = bentuk yang dikalahkan a. BATU menghancurkan GUNTING,
// GUNTING memotong KERTAS, KERTAS membungkus BATU.
export const BEATS = { rock: 'scissors', scissors: 'paper', paper: 'rock' };
export const BEATEN_BY = { rock: 'paper', scissors: 'rock', paper: 'scissors' };

export const TUNING = {
  playerSpeed: 275,
  playerRadius: 20,
  morphCooldown: 0.6, // detik antar morph
  dashCooldown: 1.2, // detik antar dash
  dashSpeed: 560,
  dashTime: 0.12, // detik durasi dash
  invulnAfterHit: 1.2, // detik kebal setelah kena hit
  startLives: 3,
  killScore: 10,
  bossScore: 500,
  goldenScore: 500,
  waveBonus: 50, // dikali nomor gelombang
  comboStep: 4, // tiap 4 bunuh beruntun pengali naik 1
  comboMax: 5,
};

export const ENEMY = {
  rock: { speed: 58, radius: 18 },
  scissors: { speed: 132, radius: 17 },
  paper: { speed: 88, radius: 18 },
  golden: { speed: 175, radius: 15 },
  boss: { speed: 46, radius: 46, hp: 5 },
};

export function waveCount(n) {
  return Math.min(30, 6 + 3 * n);
}
export function spawnInterval(n) {
  return Math.max(0.32, 1.05 - 0.06 * n);
}
export function speedScale(n) {
  return Math.min(1.8, 1 + 0.05 * (n - 1));
}
