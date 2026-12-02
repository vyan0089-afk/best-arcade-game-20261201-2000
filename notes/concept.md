# Konsep — BENTUK! v2 (Arcade, 2 Des 2026)

## Inti (TETAP dari v1 — perintah Al: lipatgandakan interaktivitas & daya tarik, bukan ganti game)

Pemain mengubah bentuk (batu/gunting/kertas) untuk mengalahkan musuh yang
berlawanan jenis, tapi bentuk yang salah saat bersentuhan justru membunuhmu.
BATU menghancurkan GUNTING, GUNTING memotong KERTAS, KERTAS membungkus BATU.
Bentuk sama = mental. Tes keunikan v1 sudah lulus (mekanik morph RPS sebagai
pusat, bukan tempelan; keputusan tiap detik: bentuk apa, kapan morph, kapan
dash, kejar emas atau aman).

## 5 konsep tambahan v2 (1 kalimat: aksi — tujuan — twist) — dipilih 1 paket

1. **Musik + Orkestra Aksi** — Musik latar chiptune yang temponya naik
   tiap gelombang + SFX kaya, tapi musik yang sama jadi metronom bahaya:
   ketukan menandai kapan raja berubah bentuk.
2. **Kartu Peningkatan** — Tiap gelombang bersih, pilih 1 dari 3 kartu
   upgrade (nyawa, cooldown, kecepatan, combo), tapi pilihanmu mengunci
   gaya main sampai akhir.
3. **Power-up Arena** — Power-up jatuh dari musuh yang dibunuh (perisai,
   magnet, slow-mo, hati), tapi mengambilnya berarti masuk ke kerumunan.
4. **Zona Bonus** — Cincin bonus muncul tiap gelombang ke-3: bunuhan di
   dalamnya bernilai ganda, tapi cincinnya menyusut dan musuh berkumpul
   di sana.
5. **Bestiary Musuh** — 5 perilaku musuh baru (penembak, pembelah,
   penghindar, pemantul, emas) + raja yang memanggil anak buah, tapi tiap
   jenis menuntut bentuk dan posisi yang berbeda.

**Dipilih: SEMUA kecuali inti paket 4 berdiri sendiri** — v2 = paket 1
(musik latar + SFX kaya) + paket 2 (kartu peningkatan antar gelombang) +
paket 3 (power-up) + paket 5 (bestiary + raja lebih berkesan) + Zona Bonus
(paket 4) sebagai momen risiko-hadiah tiap gelombang ke-3. Bukan satu
tambahan, tapi lapisan di SEMUA sumbu: suara, kontrol, keputusan,
variasi, umpan balik.

## Coret klise

- Bukan "tambah musuh lebih banyak saja" (kuantitas tanpa perilaku baru).
- Bukan "skin baru" (ganti palet tanpa mekanik).
- Bukan mode kedua (mis. mode cerita) yang memecah fokus arcade.

## Tes keunikan v2 (harus lulus semua)

- [x] Deskripsi v2 tidak bisa dipakai untuk 10 game lain: morph RPS +
      kartu upgrade + zona bonus + musik yang naik tempo.
- [x] Mekanik pusat tetap morph RPS; tambahan memperdalam, bukan mengganti.
- [x] Keputusan menarik tiap beberapa detik: bentuk, morph, dash, ambil
      power-up atau tidak, kartu upgrade apa, masuk zona bonus atau tidak.
- [x] Identitas visual spesifik: palet krem kertas/tinta/merah/teal/amber,
      glyph RPS vektor besar, pemain BERBEDA JELAS dari musuh kertas
      (outline tebal + wajah + lencana bintang + ukuran lebih besar),
      tema arena berganti tiap 3 gelombang.
- [x] Suara sendiri: judul, nama musuh, alasan kematian berbahasa
      Indonesia; musik chiptune prosedural.

## Perbaikan batas jujur v1 (WAJIB di v2)

1. Musik latar ADA (v1: hanya SFX) — loop chiptune WebAudio, tempo naik
   per gelombang, M untuk mute semua audio.
2. Auto-pause saat tab berpindah (v1: tidak ada) — visibilitychange +
   blur → jeda otomatis + spanduk "JEDA OTOMATIS".
3. Pemain vs musuh KERTAS langsung beda (v1: mirip sekilas) — pemain:
   outline hitam tebal + wajah + lencana bintang + 20% lebih besar;
   musuh kertas: cakram krem polos, outline tipis, tanpa wajah.
