// WARNA! v3 — colors: the three playable colors, their names, hex, glyph.
// One job: everything about a color id. Each color also has a SHAPE so the
// game reads without color alone (▲ red, ● blue, ■ yellow).
import { PALETTE } from './config.js';

export const COLORS = {
  red:    { id: 'red',    name: 'MERAH',  hex: PALETTE.red,    shape: '▲', key: '1', keyAlt: 'J' },
  blue:   { id: 'blue',   name: 'BIRU',   hex: PALETTE.blue,   shape: '●', key: '2', keyAlt: 'K' },
  yellow: { id: 'yellow', name: 'KUNING', hex: PALETTE.yellow, shape: '■', key: '3', keyAlt: 'L' },
  gold:   { id: 'gold',   name: 'EMAS',   hex: PALETTE.gold,   shape: '★', key: '',  keyAlt: '' },
};

export function colorOf(id) {
  return COLORS[id] || COLORS.blue;
}

export function randomColorId(rng = Math.random) {
  return ['red', 'blue', 'yellow'][Math.floor(rng() * 3)];
}

export function nextColorId(id) {
  const order = ['red', 'blue', 'yellow'];
  return order[(order.indexOf(id) + 1) % 3];
}

export function deathReasonText(enemyColorId, playerColorId) {
  const e = colorOf(enemyColorId);
  const p = colorOf(playerColorId);
  return `${e.name} ${e.shape} menabrak ${p.name} ${p.shape}-mu!`;
}
