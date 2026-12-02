// BENTUK! v2 — tuning & constants (written fresh for v2, 2 Des 2026).
// Shapes: ROCK beats SCISSORS, SCISSORS beats PAPER, PAPER beats ROCK.

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const ARENA = { x: 16, y: 96, w: 1248, h: 560 };

export const ROCK = 0;
export const SCISSORS = 1;
export const PAPER = 2;
export const SHAPE_NAMES = ['BATU', 'GUNTING', 'KERTAS'];
export const SHAPE_COLORS = ['#8d7d6b', '#e0393e', '#f2e3c6'];
export const SHAPE_DARK = ['#5d5348', '#a32529', '#cbb98f'];

// BEATS[a] = the shape that a beats.
export const BEATS = { [ROCK]: SCISSORS, [SCISSORS]: PAPER, [PAPER]: ROCK };
// LOSES_TO[a] = the shape that beats a.
export const LOSES_TO = { [ROCK]: PAPER, [SCISSORS]: ROCK, [PAPER]: SCISSORS };

export function beats(a, b) {
  return BEATS[a] === b;
}

export const PALETTE = {
  paper: '#f6ead2',
  ink: '#221d16',
  red: '#e0393e',
  teal: '#1f8a7a',
  amber: '#f2a541',
  cream: '#f2e3c6',
  gold: '#ffd94a',
  bg: '#1c1712',
};

export const THEMES = [
  { name: 'Senja', sky: '#3a2417', floor: '#4a2f1d', floorAlt: '#54371f', accent: '#f2a541', decor: 'lantern' },
  { name: 'Hutan', sky: '#0f2e26', floor: '#173d2c', floorAlt: '#1b4632', accent: '#3ec98f', decor: 'leaf' },
  { name: 'Laut Malam', sky: '#0d1b33', floor: '#12294d', floorAlt: '#16305a', accent: '#5aa9ff', decor: 'star' },
  { name: 'Merah', sky: '#330f14', floor: '#47161d', floorAlt: '#521b22', accent: '#ff5a5a', decor: 'ember' },
];

export function themeForWave(wave) {
  return THEMES[Math.min(Math.floor((wave - 1) / 3), THEMES.length - 1)];
}

export const TUNE = {
  playerRadius: 26,
  playerSpeed: 300,
  morphCooldown: 0.6,
  dashCooldown: 1.2,
  dashTime: 0.17,
  dashSpeed: 900,
  invulnTime: 1.5,
  comboWindow: 4,
  comboCapBase: 5,
  comboCapMax: 8,
  killScore: 10,
  goldenScore: 500,
  bossScore: 500,
  clearBonus: 50,
  maxLives: 5,
  startLives: 3,
  powerupDropChance: 0.14,
  goldenChance: 0.35,
  enemyBaseSpeed: 70,
  enemySpeedPerWave: 6,
  enemySpeedCap: 175,
};

export function waveEnemyCount(wave) {
  return Math.min(4 + wave, 18);
}

export function waveSpeed(wave) {
  return Math.min(TUNE.enemyBaseSpeed + wave * TUNE.enemySpeedPerWave, TUNE.enemySpeedCap);
}
