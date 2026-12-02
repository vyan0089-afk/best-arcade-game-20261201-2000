# Konsep — WARNA! v3 (2 Des 2026, ~23:56 WIB)

Bounty: best-arcade-game-20261201-2000. Build FRESH dari nol (bukan edit v2).
Deadline entry 3 Des 03:00 WIB. Target selesai ~01:00 WIB.

## 5 konsep (1 kalimat masing-masing)

1. Pemain memutar lentera untuk menarik ngengat ke api, tapi api membakar
   lentera bila terlalu dekat. — DITOLAK: terlalu mirip tetangga ronde 3
   "EMBERMOTH — orbit the lantern, dive for pollen, never touch the flame".
2. Pemain adalah magnet yang menarik bintang jatuh ke keranjang, tapi bintang
   berat menarik pemain ikut jatuh. — DITOLAK: klise kumpul-sambil-menghindar.
3. Pemain memantulkan bola cahaya antar cermin untuk menyalakan lentera, tapi
   setiap pantulan mempercepat bola. — DITOLAK: aturan tidak terbaca dalam
   satu screenshot; kontrol pantul sulit dijelaskan 10 detik.
4. Pemain menukar gravitasi untuk menjatuhkan buah ke keranjang musuh, tapi
   buah yang jatuh ke tanah jadi musuh. — DITOLAK: membingungkan, dua aturan
   sekaligus, tidak terbaca sekilas.
5. **Pemain adalah orb yang berganti warna (merah/biru/kuning); sentuh musuh
   yang warnanya SAMA untuk memakannya, sentuh warna BERBEDA dan kamu mati
   — DIPILIH.**

## Konsep terpilih: "WARNA! — Arena Samakan Warna"

Pemain mengendalikan orb yang bisa berganti warna (tombol 1-2-3 / J-K-L /
klik tombol warna / ketuk). Musuh adalah cakram warna yang bergerak dalam
formasi terbaca (garis, cincin, spiral, zigzag, ular). Sentuh musuh yang
warnanya sama denganmu → dimakan (+poin, rantai kombo naik). Sentuh warna
beda → mati, dengan alasan eksplisit ("MERAH menabrak BIRU!"). Lewati
tipis musuh warna beda → NEKAT (graze) menaikkan pengali risiko. Musuh
emas = liar (warna apa pun boleh, 500 poin). Bos tiap gelombang ke-5 =
cakram raksasa yang berganti warna — hanya bisa dilukai saat warnamu sama.

## Tes keunikan (harus lulus semua)

- Satu kalimat deskripsi tidak bisa dipakai untuk 10 game lain: "makan
  musuh dengan menyamakan warna tubuhmu" — bukan tembak, bukan hindar,
  bukan morph bentuk. [LULUS]
- Satu mekanik tidak umum sebagai pusat: samakan-warna-untuk-makan.
  [LULUS]
- Keputusan menarik tiap beberapa detik: warna apa sekarang? kejar
  mangsa sewarna atau graze musuh beda warna demi pengali? ambil musuh
  emas yang berisiko? [LULUS]
- Identitas visual spesifik: latar indigo gelap, tiga warna datar tebal
  (merah/biru/kuning) + bentuk (▲/●/■) sebagai kanal kedua agar tidak
  bergantung warna saja; pemain = orb bercincin putih + mahkota kecil;
  ancaman terdekat berdenyut dengan garis merah. [LULUS]
- Nama, dunia, teks punya suara sendiri: "WARNA!", "NEKAT", "LIAR",
  "BOS WARNA". [LULUS]

## Klise yang dihindari

- Bukan pesawat/kapal menembak gelombang di latar neon gelap.
- Bukan kumpul-sambil-menghindar di arena kosong (di sini sentuhan adalah
  SERANGAN, bukan yang dihindari — yang dihindari hanya warna yang salah).
- Bukan palet ungu/cyan-neon sebagai satu-satunya gaya (palet: indigo
  + merah/biru/kuning datar).
- Bukan judul generik ("Neon Rush", "Space Harvest").

## Kenapa konsep ini mengalahkan v2 (analisa jujur)

[FAKTA] Kriteria 1 juri diputuskan dari screenshot: v2 butuh layar judul
untuk menjelaskan siklus batu-gunting-kertas (BATU > GUNTING > KERTAS >
BATU). Warna-sama-makan terbaca dari SATU frame aksi: pemain biru,
musuh biru dimakan, musuh merah adalah ancaman — tanpa membaca aturan.
[ASUMSI] Itu keunggulan yang menentukan di perbandingan berpasangan
(margin 1 vs 5): juri langsung paham tanpa usaha.
[FAKTA] v2 ronde 3: #584, 526860 (52,7%). [TIDAK TAHU] skor/win-rate
cutoff #200 dan #50 — tidak terlihat (blind).
[ASUMSI] Kenaikan v1→v2 (+2,9 poin) datang dari sistem yang kebanyakan
tidak terlihat di screenshot statis. v3 menaruh SEMUA sistem di layar:
pengali NEKAT, formasi bernama, bos dengan bar HP + warna aktif, kartu
peningkatan — semua terbaca di screenshot.
