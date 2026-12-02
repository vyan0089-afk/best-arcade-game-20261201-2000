// BENTUK! — program hand-in (Node 22, standard library only).
// Game-nya adalah folder game/ di sebelah file ini: file statis yang
// dimuat browser secara offline (game/index.html dan modul ES-nya, tanpa
// library dan tanpa network request). Program ini menyalin game/ dan
// screenshots/ ke /output lalu menulis /output/dossier.json, ringkasan
// yang dibaca juri, dengan library make.fun yang di-vendor.
//
// Serve lokal: node serve.ts (bukan bagian entry) lalu buka
// http://localhost:8080. Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Batas yang dipakai scorer (lihat RULES.txt / gate): hanya
// text_max_bytes yang membentuk byte dossier; sisanya menolak entry
// yang scorer akan tolak (lebih dari 4 screenshot atau satu di atas
// 256 KiB; game/ lebih dari 993 file atau 48 MiB; path di bawah game/
// lebih dari 1000 byte).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
