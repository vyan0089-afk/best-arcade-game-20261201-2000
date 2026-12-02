# Self-review — BENTUK! (2 Des 2026)

Skala 1–5 (5 = terbaik). Dinilai dari hasil uji nyata di
`notes/evidence.md`, bukan dari harapan.

## Kejelasan: 5

- Aturan inti ("bentukmu harus MENGALAHKAN bentuk musuh yang
  menyentuhmu") tertulis di layar judul dengan tiga glyph + panah,
  dan HUD selalu menunjukkan bentuk saat ini di kiri bawah.
- Setiap kematian membawa alasan eksplisit ("GUNTING memotong
  KERTASmu!"), ditambah spanduk "Sisa nyawa: N".
- Screenshot cover (skor 130, KOMBO x2, nyawa, gelombang) terbaca
  dalam sekali pandang.

## Kemampuan dimainkan ulang: 5

- Gelombang tanpa batas dengan 3 pola spawn bergilir (garis, cincin,
  aliran), kecepatan naik tiap gelombang, raja tiap gelombang ke-5,
  musuh emas acak (50% per gelombang, muncul detik 6–10).
- Kombo x1–x5 memberi insentif ambil risiko; bonus bersih gelombang
  dan raja 500 poin.
- Bot keseimbangan: gelombang 5 + skor 4.170 dalam 60 detik —
  menantang tapi bisa.

## Polish: 4

- Restart instan (R), pause (P/Esc), mute (M), dash dengan indikator,
  partikel, popup skor, goyang layar, spanduk, high score lokal.
- Alasan bukan 5: tidak ada musik latar (hanya SFX synth), dan pemain
  vs musuh KERTAS mirip sekilas (cakram putih + cincin teal vs cakram
  krem + cincin teal) — pemain dibedakan oleh isian putih dan ukuran
  sedikit lebih besar, tapi bukan pembeda yang sangat kuat.
- Jeda: tidak ada jeda otomatis saat tab pindah (hanya tombol dilepas
  + dt dibatasi 0,05 dtk) — game tidak crash, tapi pemain yang
  kembali dari tab lain bisa langsung kena hit.

## Orisinalitas: 5

- Mekanik inti bukan klise arcade (bukan kumpul-sambil-menghindar,
  bukan tembak, bukan whack-a-mole): sentuhan = adu bentuk
  batu-gunting-kertas, dan bentuk yang sama mental.
- Identitas visual sendiri: kertas krem + tinta, glyph vektor
  batu-gunting-kertas (bukan emoji), judul "BENTUK! — Arena Tiga
  Jurus". Bukan tiruan cabinet yang dikenal.

## Stabilitas: 5

- Playtest 20/20 PASS, 0 console/page error di semua skrip.
- Resize, spam tombol, blur, restart dari jeda dan dari game over —
  semua aman. dt dibatasi sehingga tab yang lama tidak aktif tidak
  melompatkan simulasi.
- High score tersimpan dan terbaca kembali (4.170).

## Skor terendah: Polish (4)

Perbaikan yang sudah dilakukan untuk menaikannya: tombol morph yang
terpotong, pemain yang hilang saat berkedip, bayangan di layar game
over, dan P yang tidak melanjutkan jeda — semua sudah diperbaiki dan
diuji ulang PASS. Sisa yang tidak diperbaiki (musik latar, jeda
otomatis saat tab pindah) dicatat sebagai keterbatasan yang diketahui,
bukan dibiarkan tanpa catatan.
