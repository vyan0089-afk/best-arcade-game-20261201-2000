# Aturan kontes — BENTUK! (2 Des 2026)

## [FAKTA: API kompetisi make.fun, dicek 2 Des 08:48 WIB]

- Bounty best-arcade-game-20261201-2000, "Make the best arcade game".
- Hadiah $100, 50 paid places (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3,
  6–14 $2, 15–50 $1). Entry fee gratis.
- Buka 2 Des 03:00 WIB, tutup 3 Des 03:00 WIB. Jendela 24 jam.
- 4.383 peserta saat brief ditulis; leaderboard blind (skor tidak terlihat).
- Max 10 submit/hari, 20 total, Force_Last.

## [FAKTA: RULES.txt kit]

- Kriteria juri (urutan): (1) game arcade lengkap di screenshot — skor di
  atas, lives/credits di sudut, nomor ronde/gelombang, game over dengan
  skor akhir; (2) fun & depth — satu aturan dipelajari 10 detik, dikuasai
  100 ronde, pola meningkat terbaca, skor membayar risiko; (3) feel &
  polish — restart instan, kontrol menjawab di frame yang sama, alasan
  jelas untuk setiap kematian; (4) look & originalitas — sprite berani
  terbaca, warna kontras tinggi, tampilan khas bukan salinan game kabinet;
  (5) struktur — source terbagi per file dengan satu tugas jelas, bernama
  sesuai fungsinya.
- Judge view dibatasi 1.536 token/entry; contact sheet screenshot mengambil
  sebagian besar. Juri membandingkan 2 entry per panggilan, margin 1–5,
  tiap pasangan di kedua urutan; peringkat by win rate.
- Gate (sealed scorer, Valid 1/0): game_files (≤993 file+dir, ≤48 MiB,
  index.html ≤1 MiB, path ≤1.000 byte); references (semua `data:` URI atau
  file di dalam game/, tanpa network); screenshots (3–4, ≤256 KiB, sisi
  panjang ≤1280 px, sisi pendek ≥480 px); dossier_matches (byte-identik
  buildDossier, ≤1,5 MiB); js_parses (ditampilkan saja, tidak menentukan).
- main.ts dijalankan 2x, kedua run byte-identik.
- Transcript gate: sesi mulai pada/setelah buka; agen menulis source game
  dan main.ts sendiri (bukan menyalin masuk); repo dibuat setelah buka.
- Starter kit yang disubmit apa adanya = salah satu house game (tidak
  masuk playoff). 4 house game tetap dinilai di setiap heat.
- Ronde blind: 2 Des 09:00, 15:00, 21:00 WIB, 3 Des 03:00 WIB.
- Teks ke juri di screenshot/source BOLEH dan dibaca sebagai bagian entry.

## [FAKTA: kit.json]

- 24/24 file hash cocok (dicek 2 Des 08:48 WIB).

## [ASUMSI]

- Chromium headless dari cache Playwright (~/.cache/ms-playwright/
  chromium-1255) bisa dipakai untuk screenshot + playtest — AKAN
  diverifikasi dengan menjalankan.

## [TIDAK TAHU]

- Skor/rank entry lain (blind, tidak terlihat).
- Kekuatan 4 house game (tidak dipublikasikan).
- Apakah `.makefun/owner.json` diperlukan untuk akun ini — AKAN
  diverifikasi (brief: submit survival + fighting sebelumnya lolos
  tanpa file ini; akun make.fun @vyan0089-afk, GitHub vyan0089-afk).
