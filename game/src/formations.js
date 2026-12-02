// WARNA! v3 — formations: named spawn patterns, one per wave.
// One job: given a wave, return enemy spawn specs (x, y, vx, vy, kind).
// Patterns are readable at a glance: GARIS, CINCIN, ZIGZAG, SPIRAL, ULAR.
import { ARENA, waveEnemyCount, waveEnemySpeed } from './config.js';
import { randomColorId } from './colors.js';

function spawnSpec(x, y, vx, vy, kind, colorId) {
  return { x, y, vx, vy, kind, colorId: colorId || randomColorId() };
}

export function spawnLineFormation(wave, count) {
  const speed = waveEnemySpeed(wave);
  const out = [];
  const rows = 2;
  for (let i = 0; i < count; i++) {
    const row = i % rows;
    const col = Math.floor(i / rows);
    const x = ARENA.x + 120 + col * ((ARENA.w - 240) / Math.max(1, Math.ceil(count / rows) - 1 || 1));
    const y = ARENA.y + 90 + row * 180 + (row === 0 ? 0 : 40);
    out.push(spawnSpec(x, y, 0, speed * (row === 0 ? 1 : -0.7), 'drifter'));
  }
  return out;
}

export function spawnRingFormation(wave, count) {
  const speed = waveEnemySpeed(wave);
  const out = [];
  const cx = ARENA.x + ARENA.w / 2;
  const cy = ARENA.y + ARENA.h / 2;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const r = 180 + (i % 2) * 70;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    const dir = (i % 2 === 0) ? 1 : -1;
    out.push(spawnSpec(x, y, -Math.sin(a) * speed * 0.7 * dir, Math.cos(a) * speed * 0.7 * dir, 'wobbler'));
  }
  return out;
}

export function spawnZigzagFormation(wave, count) {
  const speed = waveEnemySpeed(wave);
  const out = [];
  for (let i = 0; i < count; i++) {
    const x = ARENA.x + 90 + (i % 5) * ((ARENA.w - 180) / 4);
    const y = ARENA.y + 60 + Math.floor(i / 5) * 110;
    out.push(spawnSpec(x, y, speed * 0.8, speed * 0.35 * (i % 2 === 0 ? 1 : -1), 'zigzag'));
  }
  return out;
}

export function spawnSpiralFormation(wave, count) {
  const speed = waveEnemySpeed(wave);
  const out = [];
  const cx = ARENA.x + ARENA.w / 2;
  const cy = ARENA.y + ARENA.h / 2;
  for (let i = 0; i < count; i++) {
    const t = i / count;
    const a = t * Math.PI * 4;
    const r = 40 + t * 230;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r * 0.7;
    out.push(spawnSpec(x, y, -Math.sin(a) * speed * 0.5, Math.cos(a) * speed * 0.5, 'wobbler'));
  }
  return out;
}

export function spawnSnakeFormation(wave, count) {
  const speed = waveEnemySpeed(wave);
  const out = [];
  for (let i = 0; i < count; i++) {
    const x = ARENA.x + 90 + i * ((ARENA.w - 180) / Math.max(1, count - 1));
    const y = ARENA.y + ARENA.h / 2 + Math.sin(i * 0.9) * 130;
    out.push(spawnSpec(x, y, 0, speed * (i % 2 === 0 ? 0.6 : -0.6), 'drifter'));
  }
  return out;
}

export function spawnWaveFormation(wave) {
  const count = waveEnemyCount(wave);
  const name = ['GARIS', 'CINCIN', 'ZIGZAG', 'SPIRAL', 'ULAR'][(wave - 1) % 5];
  const maker = {
    GARIS: spawnLineFormation,
    CINCIN: spawnRingFormation,
    ZIGZAG: spawnZigzagFormation,
    SPIRAL: spawnSpiralFormation,
    ULAR: spawnSnakeFormation,
  }[name];
  const specs = maker(wave, count);
  // Guarantee prey: at least a third of the wave shares one color.
  const preyColor = randomColorId();
  for (let i = 0; i < specs.length; i += 3) specs[i].colorId = preyColor;
  // One golden wild enemy from wave 2 on.
  if (wave >= 2) {
    specs.push(spawnSpec(
      ARENA.x + ARENA.w * 0.8, ARENA.y + 60,
      -waveEnemySpeed(wave) * 1.2, waveEnemySpeed(wave) * 0.5, 'golden', 'gold',
    ));
  }
  return { name, specs };
}
