# Bukti uji — BENTUK! (2 Des 2026)

Uji nyata di Chromium headless (Playwright, viewport 1280×720), game
dimainkan dengan keyboard sungguhan. Skrip uji:
`~/workspace/make-fun-arcade/tools/playtest.mjs` (20 cek) dan
`~/workspace/make-fun-arcade/tools/shots.mjs` (4 screenshot render asli).

## Playtest otomatis — 20/20 PASS, 0 console error

Jalan terakhir (2 Des ~02:07 WIB), perintah `node playtest.mjs`:

- Judul tampil (state title); Enter memulai game.
- Gerak 4 arah mengubah posisi (480,267) → (572,368).
- Morph keyboard: gunting lalu kertas; cooldown 0,6 dtk dihormati
  (tekan kedua saat cooldown ditolak).
- Dash mengisi cooldown (1,07 dtk).
- Bunuh lawan menaikkan skor (mekanik asli: KERTAS menyentuh BATU).
- Kena hit mengurangi nyawa + alasan jelas:
  "GUNTING memotong KERTASmu!" (nyawa 3 → 2).
- Bentuk sama mental: nyawa tetap, musuh yang ditabrak masih hidup.
- Gelombang naik setelah arena bersih.
- Pause P lalu lanjut (P / Esc) — [FAKTA] sempat BUG: P tidak bisa
  melanjutkan (cabang paused tidak menangani P; perbaikan pertama
  malah double-toggle karena tepi tekan ikut terbaca update frame
  berikutnya). Diperbaiki: resume ditangani di update() sebelum
  early-return, tepi tekan terkonsumsi sekali. Uji ulang: PASS.
- Mute M mengubah status suara (false → true).
- Resize viewport 900×600 lalu kembali aman, tanpa error.
- Restart R instan: skor 0, nyawa 3, gelombang 1.
- Spam 20 tombol aman; blur window aman.
- Game over tercapai; high score tersimpan (localStorage
  `bentuk-best-v1` = 4.170 = skor akhir); R dari game over memulai lagi.

## Bot keseimbangan — 60 detik main otomatis

Bot sederhana (morph ke bentuk yang mengalahkan musuh terdekat, kejar,
lari + dash bila musuh yang mengalahkan kita mendekat):

- Run 1 (sebelum perbaikan bot): skor 0, gelombang 1 — bot tidak pernah
  morph karena musuh gelombang 1 semuanya BATU dan bot berbentuk BATU.
  [FAKTA] Ini bug BOT (bukan game): logika bot tidak morph saat bentuk
  sama. Diperbaiki.
- Run 2: skor 2.430, gelombang 5, nyawa 2 (1 nyawa hilang).
- Run 3: skor 4.170, gelombang 5, nyawa 2.
- Kesimpulan: pemain yang cukup baik mencapai gelombang 5 dalam 60
  detik dan meraih ribuan poin; game bisa dimenangkan skornya (tidak
  ada akhir — gelombang tanpa batas, seperti arcade klasik) dan bisa
  kalah (nyawa habis). Tidak ada jalan pintas: musuh mengejar pemain,
  jadi berkemah di sudut tidak membantu; dash hanya 0,17 dtk kebal.

## Screenshot — 4 render asli (2 Des 02:05 WIB)

Semua JPEG 1280×720, diambil dari game yang sedang berjalan:

- `1-action.jpg` (61.472 B) — cover: skor 130, KOMBO x2, 3 nyawa,
  gelombang 2, pemain terlihat di tengah, 8 musuh tiga bentuk.
- `2-title.jpg` (82.194 B) — layar judul + aturan + kontrol.
- `3-gameover.jpg` (67.111 B) — GAME OVER, alasan kematian,
  SKOR AKHIR 130, GELOMBANG 5, "★ REKOR BARU! ★".
- `4-boss.jpg` (59.971 B) — raja gelombang 5 (mahkota + bilah HP),
  gelombang 5, skor 130, KOMBO x2.
- Skor 130 di screenshot diperoleh lewat mekanik asli (6 bunuhan
  KERTAS vs BATU + bonus bersih gelombang), bukan diatur manual.
- 0 console/page error selama pengambilan screenshot.

## Bug yang ditemukan dan diperbaiki selama uji

1. Musuh yang menyentuh pemain kebal ikut mati gratis (sentuhan
   tertahan invuln menghabiskan musuh) — diperbaiki: musuh mental.
2. Pemain hilang total saat berkedip (invuln) — diperbaiki: transparan
   0,35, tetap terlihat.
3. Label "GUNTING" terpotong di tombol morph — diperbaiki: tombol
   dilebarkan (102 px), font 12 px; zona klik diselaraskan.
4. Bayangan pemain tertinggal di layar game over — diperbaiki: pemain
   tidak digambar saat game over.
5. P tidak melanjutkan dari jeda — diperbaiki (lihat atas).
6. Undian musuh emas dievaluasi tiap frame (hampir pasti muncul) —
   diperbaiki: undian + detik muncul diputuskan sekali di startWave.

## Yang TIDAK diuji

- Suara: WebAudio synth hanya bisa diverifikasi tidak error (tidak ada
  output audio di headless); nada tidak didengarkan manusia.
- Perangkat nyata (keyboard fisik, layar sentuh, performa CPU rendah).
- Ketahanan di atas gelombang 5 untuk pemain manusia (bot mencapai 5
  dalam 60 detik; gelombang lebih tinggi belum diuji manusia).
