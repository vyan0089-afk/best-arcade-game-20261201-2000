// BENTUK! v2 — power-ups: drops from kills, picked up by touch.
// shield (Perisai): absorb the next hit. heart (Hati): +1 life (max 5).
// magnet (Magnet): pickup radius x3 for 8s. slow (Jam Pasir): enemies at
// half speed for 6s. star (Bintang): combo cannot reset for 10s, +1 combo now.

import { ARENA } from './config.js';

export const POWERUPS = {
  SHIELD: 'shield',
  HEART: 'heart',
  MAGNET: 'magnet',
  SLOW: 'slow',
  STAR: 'star',
};

export const POWERUP_INFO = {
  [POWERUPS.SHIELD]: { label: 'PERISAI', color: '#5aa9ff', desc: 'Tahan 1 serangan' },
  [POWERUPS.HEART]: { label: 'HATI', color: '#ff5a7a', desc: '+1 nyawa (maks 5)' },
  [POWERUPS.MAGNET]: { label: 'MAGNET', color: '#ffd94a', desc: 'Jangkauan ambil ×3, 8 dtk' },
  [POWERUPS.SLOW]: { label: 'JAM PASIR', color: '#b78cff', desc: 'Musuh ½ kecepatan, 6 dtk' },
  [POWERUPS.STAR]: { label: 'BINTANG', color: '#ff9d2e', desc: 'Kombo tak bisa putus, 10 dtk' },
};

const KINDS = [
  POWERUPS.SHIELD, POWERUPS.HEART, POWERUPS.MAGNET, POWERUPS.SLOW, POWERUPS.STAR,
];

export function randomPowerup() {
  return KINDS[Math.floor(Math.random() * KINDS.length)];
}

export function makePowerup(kind, x, y) {
  return {
    kind,
    x: Math.max(ARENA.x + 24, Math.min(ARENA.x + ARENA.w - 24, x)),
    y: Math.max(ARENA.y + 24, Math.min(ARENA.y + ARENA.h - 24, y)),
    r: 16,
    life: 8,
    bob: Math.random() * Math.PI * 2,
  };
}

export function updatePowerup(p, player, dt) {
  p.life -= dt;
  p.bob += dt * 3;
  // Magnet: drift toward the player when in pickup radius.
  const dx = player.x - p.x;
  const dy = player.y - p.y;
  const d = Math.hypot(dx, dy);
  if (d < player.pickupRadius * 3.4 && d > 1) {
    const pull = 260 * dt;
    p.x += (dx / d) * pull;
    p.y += (dy / d) * pull;
  }
  return p.life > 0;
}
