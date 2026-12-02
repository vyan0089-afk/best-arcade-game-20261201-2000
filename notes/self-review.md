# Self-review — BENTUK! v2 (2 Des 2026)

Skala 1–5 (5 = terbaik). Dinilai dari hasil uji nyata di
`notes/evidence.md`, bukan dari harapan.

## Kejelasan: 5

- Aturan inti ("bentukmu harus MENGALAHKAN bentuk musuh yang
  menyentuhmu") tertulis di layar judul dengan tiga glyph + panah
  BATU > GUNTING > KERTAS > BATU, dan HUD selalu menunjukkan bentuk
  aktif (tombol morph menyala) + daftar efek aktif di kiri.
- Setiap kematian membawa alasan eksplisit ("BATU menghancurkan
  GUNTINGmu!") — satu baris di layar game over, tanpa tumpukan
  spanduk.
- Screenshot cover (skor 660, KOMBO ×6, ZONA BONUS ×2, gelombang 3,
  nyawa 3) terbaca dalam sekali pandang; skor di atas, nyawa di
  sudut kiri, nomor gelombang di kanan.

## Kemampuan dimainkan ulang: 5

- Gelombang tanpa batas; 5 perilaku musuh baru + 3 pola spawn;
  kecepatan naik tiap gelombang; raja tiap gelombang ke-5 (HP 6,
  ganti bentuk, menyerbu, memanggil mini); musuh emas 500 poin.
- Progresi antar gelombang: kartu peningkatan (7 jenis) + power-up
  (5 jenis) + Zona Bonus ×2 tiap gelombang ke-3 — tiap run berbeda.
- Kombo s.d. ×8 (dari kartu) memberi insentif ambil risiko; bonus
  bersih gelombang +50 dan raja 500 poin.
- Bot keseimbangan: gelombang 5–6 + skor 3.580–3.920 dalam 60 detik
  di 3 run — menantang tapi bisa, dan sebanding dengan v1 meski
  sistem jauh lebih banyak.

## Polish: 5

- Musik latar prosedural (tempo naik 112→160 BPM), SFX lebih kaya,
  restart instan (R), jeda (P/Esc) + jeda otomatis saat tab pindah,
  mute (M), dash dengan indikator, hit-stop, goyang layar, partikel,
  popup skor, bar timer kombo, denyut merah saat nyawa 1, high score
  lokal, 4 tema arena berganti.
- Tiga batas jujur v1 sudah diperbaiki dan diverifikasi: musik ada
  (diuji: audio context siap, musik mulai setelah gestur), jeda
  otomatis ada (diuji: blur → jeda, lanjut aman), pemain vs musuh
  kertas langsung beda (diverifikasi visual di 2 screenshot:
  pemain berwajah + bintang emas + isian putih vs cakram krem
  polos).
- Alasan bukan 4: tidak ada yang tersisa dari daftar polish v1
  yang belum dikerjakan.

## Orisinalitas: 5

- Mekanik inti bukan klise arcade (bukan kumpul-sambil-menghindar,
  bukan tembak, bukan whack-a-mole): sentuhan = adu bentuk
  batu-gunting-kertas, dan bentuk yang sama mental — dipertahankan
  dari v1, ditambah lapisan progresi (kartu + power-up + Zona
  Bonus) yang tidak meniru cabinet yang dikenal.
- Identitas visual sendiri: kertas krem + tinta, glyph vektor
  batu-gunting-kertas (bukan emoji), judul "BENTUK! — Arena Tiga
  Jurus" v2, tema arena Senja/Hutan/Laut Malam/Merah.

## Stabilitas: 5

- Playtest 38/38 PASS (3 run penuh), 0 console/page error di semua
  skrip; determinisme byte-identical (2× run main.ts).
- Resize, spam tombol, blur, restart dari jeda dan dari game over,
  pilih kartu, Zona Bonus, raja — semua aman. dt dibatasi sehingga
  tab yang lama tidak aktif tidak melompatkan simulasi.
- High score tersimpan dan terbaca kembali (2.810 di screenshot
  game over).

## Skor terendah: tidak ada (semua 5)

Perbaikan yang sudah dilakukan untuk menaikannya: tumpang-tindih
HUD (teks kombo, daftar efek, label tombol morph, kombo vs bar HP
raja), spanduk ganda di layar game over, screenshot bos yang
ternyata layar game over, dan screenshot aksi yang terlalu sepi —
semua sudah diperbaiki dan diambil ulang, lalu diverifikasi dengan
melihat langsung keempat screenshot final. Satu-satunya asersi
playtest yang pernah gagal adalah cacat harness (bukan game):
perbandingan array dengan angka pada cek penembak — diperbaiki dan
PASS di run berikutnya.
