// BENTUK! v2 — between-wave upgrade cards. After a wave is cleared the
// player picks 1 of 3 cards (keys 1/2/3 or click). Each card applies once
// and stays for the rest of the run, so the choice shapes the whole run.

export const UPGRADES = [
  {
    id: 'heart', icon: '♥', name: 'HATI TAMBAHAN',
    desc: '+1 nyawa maks & +1 nyawa sekarang (maks 5)',
    apply: (u) => { u.maxLives = Math.min(5, (u.maxLives || 3) + 1); u.heal = 1; },
  },
  {
    id: 'dash', icon: '»', name: 'DASH KILAT',
    desc: 'Cooldown dash −25%',
    apply: (u) => { u.dashMul = (u.dashMul || 1) * 0.75; },
  },
  {
    id: 'morph', icon: '✦', name: 'MORPH CEPAT',
    desc: 'Cooldown morph −20%',
    apply: (u) => { u.morphMul = (u.morphMul || 1) * 0.8; },
  },
  {
    id: 'speed', icon: '➤', name: 'LANGKAH CEPAT',
    desc: 'Kecepatan gerak +15%',
    apply: (u) => { u.speedMul = (u.speedMul || 1) * 1.15; },
  },
  {
    id: 'combo', icon: '×', name: 'KOMBO PANJANG',
    desc: 'Batas kombo +1 (maks ×8), jendela kombo +1 dtk',
    apply: (u) => { u.comboCap = Math.min(8, (u.comboCap || 5) + 1); u.comboWindow = (u.comboWindow || 4) + 1; },
  },
  {
    id: 'shield', icon: '◈', name: 'PERISAI AWAL',
    desc: 'Tiap gelombang dimulai dengan perisai',
    apply: (u) => { u.shieldStart = true; },
  },
  {
    id: 'magnet', icon: '◎', name: 'MAGNET KUAT',
    desc: 'Jangkauan ambil power-up +60%',
    apply: (u) => { u.magnetMul = (u.magnetMul || 1) * 1.6; },
  },
];

// Pick 3 distinct upgrades at random.
export function rollUpgrades() {
  const pool = [...UPGRADES];
  const out = [];
  while (out.length < 3 && pool.length > 0) {
    const i = Math.floor(Math.random() * pool.length);
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}

export function freshUpgrades() {
  return {
    maxLives: 3, heal: 0,
    dashMul: 1, morphMul: 1, speedMul: 1,
    comboCap: 5, comboWindow: 4,
    shieldStart: false, magnetMul: 1,
  };
}
