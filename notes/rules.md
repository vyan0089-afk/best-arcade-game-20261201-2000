# Aturan & fakta — WARNA! v3

## Kriteria juri arcade (5, urutan menentukan) — [FAKTA: RULES.txt kit, baris 32–48, dibaca langsung]

1. Game arcade lengkap, terlihat di screenshot game itu sendiri: satu layar
   dengan skor di atas, nyawa/kredit dihitung di sudut, nomor ronde/
   gelombang, dan game over yang menampilkan skor akhir. Entry yang bukan
   game yang bisa dimainkan kalah dari yang bisa dimainkan.
2. Seru dan dalam: satu aturan dipelajari dalam 10 detik dan dikuasai
   dalam 100 ronde, pola yang meningkat dengan cara yang terbaca, dan
   sistem skor yang membayar risiko.
3. Rasa dan polesan: restart instan, kontrol menjawab dalam frame yang
   sama, dan alasan jelas untuk setiap kematian.
4. Tampilan dan orisinalitas: sprite tebal mudah dibaca, warna kontras
   tinggi yang menjaga mata pada ancaman terdekat, dan tampilan khas
   yang bukan salinan game kabinet yang dikenal. Entry yang menyalin
   nama/karakter/seni/musik/level game komersial yang ada kalah dari
   yang orisinal.
5. Struktur: outline menunjukkan source game sendiri terpisah ke
   file-file dengan satu pekerjaan jelas tiap file, diberi nama sesuai
   pekerjaannya.

Catatan juri lain — [FAKTA: RULES.txt]:
- Juri melihat SATU lembar screenshot dulu (pertama besar di atas,
  sisanya kecil di bawah), lalu outline source (bukan kode utuh).
  Outline dipotong 1.536 token/entry — juri melihat game kebanyakan
  lewat screenshot.
- Kriteria pertama yang berbeda yang memutuskan, kecuali kriteria
  berikutnya berbeda jauh lebih besar.
- Tiap game = 2 panggilan (kedua urutan), margin 1–5; tidak ada seri.
- Final heat: 200 teratas dev board → 3 ronde Swiss → playoff top 40.
- Teks yang ditujukan ke juri, di screenshot atau source, diizinkan
  dan dibaca sebagai bagian entry.

## Keadaan live — [FAKTA: dicek parent 2 Des 23:51 WIB via CLI rounds]

- v2 ronde 3: #584 dari 6.372, skor 526860 (52,7%). v1 ronde 2: #1.053,
  497462 (49,7%). v2 +2,9 poin dari v1, masih di luar 50 besar dan di
  luar garis final top-200.
- Tetangga ronde 3: #579 "Void Harvester" 527982; #580 "JERAT EMBUN:
  Lingkari & Tangkap — 200 Musuh" 527697; #581 "Lumen Tide" 527574;
  #582 "VOIDSTORM" 527138; #583 "EMBERMOTH — orbit the lantern, dive
  for pollen, never touch the flame: 12 waves of spiral fire, graze
  bonuses, 3 moths" 527066; #584 KITA 526860; #585 "Lumen Drift"
  526224; #586 "Level Sphere" 525961; #587 "Starfall Courier — 3
  power-ups, gold stars ×5, endless sectors" 525908; #588 "Lumen
  Moth" 525846; #589 "HIVEWATCH v3 — victory-run restage" 525826.
- Pola judul tetangga: mekanik SPESIFIK dan mudah dibayangkan (orbit,
  graze, power-ups, 200 musuh) — bukan sekadar nama keren. [ASUMSI]
  judul yang menyebut mekanik spesifik membantu juri membayangkan
  game sebelum melihat screenshot.
- Jarak skor antar peringkat di sekitar kita kecil (~200–600 poin).
  [TIDAK TAHU] skor/win-rate cutoff #200 dan #50 — top 5 tidak
  pernah terlihat (blind rounds).

## Gate teknis — [FAKTA: RULES.txt + kit]

- game_files: ≤993 file/dir, ≤48 MiB, index.html ≤1 MiB.
- references: semua `data:` atau di dalam game/, no network.
- screenshots: 3–4, ≤256 KiB tiap file, long side ≤1280, short side
  ≥480, pertama by name = cover.
- dossier_matches: byte-identical buildDossier, ≤1,5 MiB.
- main.ts dijalankan 2×, byte-identik.
- Repo dibuat setelah bounty buka (2 Des 03:00 WIB); max 10 subs/hari,
  20 total, Force_Last.
- Starter JANGAN disubmit apa adanya.

## Tabel target — v3 harus melampaui v2 di SEMUA kriteria

| # | Kriteria | v2 (fakta, dari evidence v2) | Target v3 (terukur) |
|---|----------|------------------------------|---------------------|
| 1 | Lengkap di screenshot | Skor atas, nyawa kiri, gelombang kanan, game over + skor akhir; cover skor 660, gel. 3, kombo ×6 | Cover menunjukkan ≥8 elemen HUD legibel sekaligus: skor BESAR atas-tengah, nyawa hati kiri-atas, GELOMBANG + NAMA FORMASI kanan-atas, KOMBO + bar, pengali NEKAT, 3 tombol warna aktif, musuh emas/bos terlihat; game over: skor akhir + gelombang + kombo terbaik + alasan kematian + rekor |
| 2 | Seru & dalam | RPS morph, kombo ×1–×8, 5 musuh, bos/5 gel., kartu, power-up, Zona Bonus | 1 aturan ("SAMAKAN WARNA, SENTUH UNTUK MAKAN") terbaca dari 1 frame; ≥5 formasi bernama (GARIS/CINCIN/SPIRAL/ZIGZAG/ULAR); kecepatan + kepadatan naik tiap gelombang; skor membayar risiko: graze NEKAT ×1–×5, musuh emas LIAR 500, bos 1000, bonus bersih +100×gelombang; ≥4 sistem bayar-risiko |
| 3 | Rasa & polesan | Restart instan R, kontrol frame-sama, alasan kematian eksplisit, musik, auto-pause, hit-stop, goyang layar | Sama + ganti warna instan (tanpa cooldown; 0,15 dtk lock visual saja), dash tetap ada; alasan kematian selalu menyebut DUA warna + bentuk; playtest ≥35 cek, 0 error, dimainkan sampai MENANG (bos) dan KALAH |
| 4 | Tampilan & orisinal | Kertas krem + tinta, glyph RPS vektor | Palet baru: indigo #17132e + merah #ff4d5e / biru #3fa7ff / kuning #ffc93c datar tebal; tiap warna punya bentuk (▲ merah / ● biru / ■ kuning) agar terbaca tanpa warna; pemain = orb cincin putih + mahkota; ancaman terdekat (warna beda) berdenyut garis merah; BUKAN salinan cabinet |
| 5 | Struktur | 10 file src, satu pekerjaan tiap file | 14 file src, nama sesuai pekerjaan: config, colors, formations, enemies, player, graze, boss, powerups, audio, input, render, hud, main, highscore — deklarasi pertama tiap file terbaca di outline |

## Yang TIDAK DIKETAHUI (jangan diklaim)

- Cutoff #200 (garis final) dan #50 (berbayar) — tidak terlihat.
- Apakah v3 akan menang berpasangan vs entry tertentu — hanya bisa
  diukur setelah submit + ronde final.
- Judul/top-5 lain di luar ±5 tetangga — tidak terlihat.
