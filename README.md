# WARNA! — Arena Samakan Warna (v3)

Game arcade untuk bounty make.fun `best-arcade-game-20261201-2000`.
Kamu adalah orb yang berganti warna. **Samakan warna, sentuh untuk makan:**
sentuh musuh yang warnanya sama denganmu untuk memakannya (+poin, kombo
naik). Sentuh warna yang berbeda dan kamu mati. Lewati tipis musuh warna
beda untuk NEKAT — pengali skor naik sampai ×5. Musuh EMAS ★ liar: warna
apa pun boleh memakannya (500 poin). Bos tiap gelombang ke-5 berganti warna
— hanya bisa dilukai saat warnamu sama. Menang di gelombang 10.

## Cara main

- **Gerak:** WASD / panah / seret mouse atau sentuh.
- **Ganti warna:** 1-2-3 / J-K-L, atau klik tombol warna besar di bawah
  (MERAH ▲ / BIRU ● / KUNING ■).
- **Dash:** Spasi (kebal 0,25 dtk). **Jeda:** P. **Suara:** M. **Ulang:** R.
- Setelah tiap gelombang bersih, pilih 1 dari 3 kartu peningkatan.
- Tiap gelombang punya formasi bernama (GARIS, CINCIN, ZIGZAG, SPIRAL,
  ULAR). Tiap gelombang ke-3 ada ZONA BONUS ×2. Tiap gelombang ke-5 ada BOS.

## Menjalankan

```sh
node serve.ts   # lalu buka http://localhost:8080
```

Tanpa dependensi, tanpa network — semua file lokal di `game/`.
Skor tertinggi tersimpan di localStorage.
