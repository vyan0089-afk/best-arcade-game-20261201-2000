// WARNA! v3 — config: numbers, palette, wave table. One job: constants.
export const VIEW_W = 1280;
export const VIEW_H = 720;
export const ARENA = { x: 24, y: 96, w: 1232, h: 520 };

export const PALETTE = {
  bg: '#17132e',
  bg2: '#1f1840',
  panel: '#241c4e',
  ink: '#f5f1e6',
  dim: '#b9b3d6',
  red: '#ff4d5e',
  blue: '#3fa7ff',
  yellow: '#ffc93c',
  gold: '#ffd94d',
  danger: '#ff2e4d',
  ok: '#37e08b',
};

export const COLOR_IDS = ['red', 'blue', 'yellow'];

export const WAVE_FORMATIONS = [
  'GARIS', 'CINCIN', 'ZIGZAG', 'SPIRAL', 'ULAR',
  'GARIS', 'CINCIN', 'SPIRAL', 'ZIGZAG', 'ULAR',
];

export function waveFormationName(wave) {
  return WAVE_FORMATIONS[(wave - 1) % WAVE_FORMATIONS.length];
}

export function waveEnemyCount(wave) {
  return Math.min(6 + wave * 2, 30);
}

export function waveEnemySpeed(wave) {
  return 55 + wave * 9;
}

export function isBossWave(wave) {
  return wave % 5 === 0;
}

export function isBonusWave(wave) {
  return wave % 3 === 0;
}
