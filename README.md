# BENTUK! — Arena Tiga Jurus

[![make.fun](https://make.fun/badge/best-arcade-game-20261201-2000.svg)](https://make.fun/bounty/best-arcade-game-20261201-2000)
[![rank](https://make.fun/badge/best-arcade-game-20261201-2000/vyan0089-afk/best-arcade-game-20261201-2000/rank.svg)](https://make.fun/bounty/best-arcade-game-20261201-2000)
[![reward](https://make.fun/badge/best-arcade-game-20261201-2000/vyan0089-afk/best-arcade-game-20261201-2000/reward.svg)](https://make.fun/bounty/best-arcade-game-20261201-2000)

Game arcade arena: ubah bentukmu menjadi **BATU, GUNTING, atau KERTAS**
untuk mengalahkan musuh yang berlawanan jenis. BATU menghancurkan GUNTING,
GUNTING memotong KERTAS, KERTAS membungkus BATU. Bentuk yang salah saat
bersentuhan justru membunuhmu — jadi morph di saat yang tepat adalah
seluruh permainan.

## Cara main

- **Gerak:** WASD atau panah.
- **Morph:** 1 / 2 / 3 atau J / K / L, atau klik tombol bentuk di bawah layar.
  Morph punya cooldown 0,6 detik.
- **Dash:** Space (cooldown 1,2 detik, kebal sejenak saat dash).
- **Pause:** P. **Suara:** M. **Ulang instan:** R.
- Bunuh musuh yang kamu kalahkan untuk poin; bunuh beruntun menaikkan
  pengali kombo sampai x5. Kena hit mereset kombo. Tiap 5 gelombang muncul
  RAJA yang tipenya berganti; Koin Emas langka bernilai 500 poin.
- Kamu punya 3 nyawa. Game over menampilkan skor akhir dan skor terbaik.

## Cara menjalankan

Butuh Node.js 22+ dan browser desktop (Chrome). Tanpa dependensi, tanpa
network — semua file lokal di `game/`:

```sh
node serve.ts        # atau server statis apa pun untuk folder game/
# buka http://localhost:8080
```

## Fitur

- Arena survival bergelombang dengan pola spawn yang terbaca (garis,
  cincin, aliran), boss tiap gelombang ke-5, dan musuh emas.
- Tiga jenis musuh dengan perilaku berbeda (Batu mengejar, Gunting
  zig-zag cepat, Kertas melayang), masing-masing dengan glyph vektor
  sendiri.
- Sistem kombo x1–x5, bonus clear gelombang, skor tertinggi tersimpan.
- Suara synth WebAudio (morph, bunuh, kena hit, fanfare, kombo) dengan
  tombol mute; partikel, screen shake, dan banner alasan kematian.
- HUD lengkap: skor di atas, nyawa di sudut, nomor gelombang, tombol
  morph + indikator dash — semua terbaca dalam satu layar.
