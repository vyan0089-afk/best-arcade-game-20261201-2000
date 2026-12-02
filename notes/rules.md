# Aturan kontes — BENTUK! v2 (2 Des 2026)

## [FAKTA: brief v2 + hasil ronde 2 v1, dicek 2 Des 15:25 WIB]

- Bounty best-arcade-game-20261201-2000, "Make the best arcade game".
- Hadiah $100, 50 paid places (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3,
  6–14 $2, 15–50 $1). Entry fee gratis.
- Buka 2 Des 03:00 WIB, tutup 3 Des 03:00 WIB. Jendela 24 jam.
- v1 "BENTUK!": ronde 2 #1.053 dari 5.768, skor 497462 (≈49,7% win rate);
  kit check server 26 lolos, 0 gagal.
- Ronde blind: R3 2 Des 21:00 WIB, final 3 Des 03:00 WIB.
- Max 10 submit/hari, 20 total, Force_Last.
- Perintah Al 2 Des 15:22 WIB: "Buat lebih interaktif dan menarik, harus
  lebih 2 x lipat lebih baik" — v2 ini jawabannya.

## [FAKTA: RULES.txt kit — kriteria juri, urutan]

1. Game arcade lengkap di screenshot — skor di atas, lives/credits di
   sudut, nomor ronde/gelombang, game over dengan skor akhir.
2. Fun & depth — satu aturan dipelajari 10 detik, dikuasai 100 ronde,
   pola meningkat terbaca, skor membayar risiko.
3. Feel & polish — restart instan, kontrol menjawab di frame yang sama,
   alasan jelas untuk setiap kematian.
4. Look & originalitas — sprite berani terbaca, warna kontras tinggi,
   tampilan khas bukan salinan game kabinet.
5. Struktur — source terbagi per file dengan satu tugas jelas, bernama
   sesuai fungsinya.
- Judge view dibatasi 1.536 token/entry; contact sheet screenshot mengambil
  sebagian besar. Juri membandingkan 2 entry per panggilan, margin 1–5,
  tiap pasangan di kedua urutan; peringkat by win rate.
- Gate: game_files (≤993 file+dir, ≤48 MiB, index.html ≤1 MiB, path
  ≤1.000 byte); references (semua `data:` URI atau file di dalam game/,
  tanpa network); screenshots (3–4, ≤256 KiB, sisi panjang ≤1280 px,
  sisi pendek ≥480 px); dossier_matches (byte-identik buildDossier,
  ≤1,5 MiB); js_parses (ditampilkan saja, tidak menentukan).
- main.ts dijalankan 2x, kedua run byte-identik.
- Transcript gate: sesi mulai pada/setelah buka; agen menulis source game
  dan main.ts sendiri (bukan menyalin masuk); repo dibuat setelah buka.
- Starter kit yang disubmit apa adanya = salah satu house game (tidak
  masuk playoff). 4 house game tetap dinilai di setiap heat.
- Teks ke juri di screenshot/source BOLEH dan dibaca sebagai bagian entry.

## [FAKTA: kit.json]

- Kit level 92, 24/24 file hash cocok (dicek 2 Des 08:48 WIB, v1).

## [ASUMSI]

- Chromium headless dari cache Playwright (~/.cache/ms-playwright/
  chromium-1255) bisa dipakai untuk screenshot + playtest — AKAN
  diverifikasi dengan menjalankan.
- `playwright-core` dari node_modules tools v1 bisa diimpor langsung
  (library, bukan source v1) — AKAN diverifikasi.

## [TIDAK TAHU]

- Skor/rank lima besar (blind, tidak terlihat).
- Kekuatan 4 house game (tidak dipublikasikan).
