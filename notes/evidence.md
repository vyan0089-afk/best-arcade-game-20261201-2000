# Bukti — BENTUK! v2 (2 Des 2026)

Game arcade v2 untuk bounty `best-arcade-game-20261201-2000`.
Semua kode ditulis baru di sesi ini (tidak ada salinan dari v1;
source v1 tidak pernah dibuka — hanya notes/desainnya yang dibaca).

## Yang baru dibanding v1 (perintah Al: 2× lebih interaktif & menarik)

1. **Musik latar** — chiptune prosedural WebAudio (bass + lead +
   hat), tempo naik 112 → 160 BPM seiring gelombang; melodi 8 not
   berubah tiap gelombang. Mute (M), musik mulai setelah gestur
   pertama. v1 tidak punya musik sama sekali.
2. **Kartu peningkatan** — setelah tiap gelombang bersih, pilih 1
   dari 3 kartu (nyawa, dash −25%, morph −20%, kecepatan +15%,
   batas kombo +1 s.d. ×8, perisai awal, magnet +60%).
3. **Power-up** — perisai, nyawa, magnet, lambat (slow-mo 6 dtk),
   bintang (kunci kombo 8 dtk); durasi tampil di HUD kiri.
4. **5 musuh baru** — penembak (bola berbentuk, aturan RPS berlaku
   pada bola), pembelah (jadi 2 mini), pengelak, pemantul, emas
   (bentuk berputar 0,4 dtk, 500 poin); raja kini HP 6, ganti bentuk
   tiap 2 dtk, menyerbu, dan memanggil 2 mini di setengah HP.
5. **Zona Bonus tiap gelombang ke-3** — cincin menyusut, bunuh di
   dalamnya ×2 poin.
6. **Kontrol lebih banyak cara** — keyboard (WASD/panah, 1-2-3 /
   J-K-L, Spasi dash, P jeda, M suara, R ulang), mouse (klik tombol
   morph, seret untuk bergerak), sentuh (pointer events).
7. **Jeda otomatis saat tab pindah** — `visibilitychange` + `blur`
   → "JEDA OTOMATIS", lanjut dengan P/klik.
8. **Pemain vs musuh KERTAS langsung beda** — pemain: isian putih,
   garis tinta tebal, wajah, lencana bintang emas, 20% lebih besar;
   musuh kertas: cakram krem pucat, garis teal tipis, tanpa wajah.
9. **Tema arena berganti tiap 3 gelombang** — Senja / Hutan / Laut
   Malam / Merah, dengan dekor + partikel ambien sendiri.
10. **Umpan balik tiap aksi** — hit-stop, goyang layar, partikel,
    popup skor (+10/+50/+100), bar timer kombo, denyut merah saat
    nyawa 1, spanduk kematian dengan alasan eksplisit.

## Playtest otomatis (38/38 PASS)

`tools/playtest.mjs` (Playwright headless, Chromium 1255), dijalankan
3× penuh. Run terakhir: **38/38 PASS, 0 console/page error.**

- Judul tampil; Enter mulai; musik mulai setelah gestur; audio
  context siap.
- Gerak kanan mengubah x; morph ke gunting/batu/kertas; cooldown
  morph memblokir lalu membuka; morph via klik tombol mouse.
- Dash menggerakkan pemain; bunuh menaikkan skor; kombo naik;
  bentuk sama tidak mengurangi nyawa; sentuhan kalah mengurangi
  nyawa; kombo reset saat kena hit.
- Perisai diambil dan menyerap hit tanpa kehilangan nyawa.
- Layar peningkatan menawarkan 3 kartu; pilih kartu → gelombang 2.
- Zona Bonus muncul di gelombang 3; raja muncul di gelombang 5
  dengan HP 6.
- Penembak menembak bola (sempat gagal di run 1–2 karena cacat
  harness: asersi membandingkan array dengan angka — diperbaiki,
  PASS di run 3).
- P jeda/lanjut; blur auto-jeda; lanjut setelah auto-jeda; M mute;
  resize aman; spam tombol aman; R restart instan; game over
  tercapai; high score tersimpan (130); R dari game over restart.
- **Bot keseimbangan (60 dtk, 3 run): 3.650 / 3.580 / 3.920 poin,
  gelombang 5–6, nyawa sisa 1–2** — sebanding dengan v1
  (2.430–4.170, gelombang 5) dengan sistem yang jauh lebih banyak.
- Pemain diam (idle) kalah → game over.

## Screenshot (4 file, 1280×720, semua dilihat langsung)

`entry/screenshots/` — semua dari permainan nyata (bot + skrip),
bukan dari hook `?shot=` (game tidak punya hook itu).

| File | Ukuran | Isi (terverifikasi visual) |
|---|---|---|
| 1-action.jpg | 58.487 B | Skor 660, GELOMBANG 3, KOMBO ×6 + bar, ZONA BONUS ×2, 3 nyawa, pemain (batu, wajah + bintang) di dalam zona, 4 musuh, tombol morph 1/J 2/K 3/L terbaca penuh |
| 2-title.jpg | 85.764 B | Judul BENTUK! v2, tiga glyph + BATU > GUNTING > KERTAS > BATU, aturan, daftar "BARU di v2", kontrol, "Tekan ENTER atau klik untuk mulai" |
| 3-gameover.jpg | 60.738 B | GAME OVER, alasan "BATU menghancurkan GUNTINGmu!", SKOR AKHIR 2810, Gelombang 5, Kombo terbaik ×5, REKOR BARU!, "Tekan R untuk main lagi", 0 nyawa |
| 4-boss.jpg | 61.756 B | GELOMBANG 5, skor 900, RAJA (gunting besar + mahkota) + bar HP penuh, pemain (batu, wajah + bintang + cincin magnet) terpisah jelas, PERISAI aktif |

Kandidat ke-5 (tidak dikirim): `tools/shots-raw/5-upgrade.jpg`
(82.334 B) — "GELOMBANG 1 BERSIH! +50" + 3 kartu peningkatan.

## Perbaikan setelah tinjauan visual screenshot

- Teks KOMBO ×N dan daftar efek menabrak garis tepi arena →
  dipindah ke dalam arena (y=120 / y=124).
- Spanduk alasan kematian menumpuk dengan layar game over →
  spanduk dibersihkan saat game over dan tidak digambar di layar itu.
- Label tombol morph terpotong ("tombol 1 / J") → disingkat
  "1 / J" dan font nama 12 px (GUNTING kini muat penuh).
- Teks KOMBO menabrak bar HP raja saat raja hidup → kombo turun
  ke y=152 bila ada raja.
- Screenshot bos pertama ternyata layar game over (pemain mati
  saat menunggu) → diambil ulang dengan bot yang terus bermain;
  screenshot aksi pertama terlalu sepi (gelombang 1, 1 musuh) →
  diambil ulang dengan syarat gelombang ≥2, ≥4 musuh, kombo ≥2.

## Determinisme

`MAKEFUN_OUTPUT_DIR=out node main.ts` dijalankan 2× → keluaran
**byte-identical** (`diff -r` bersih). `dossier.json` 431.009 B.

## Kit check (2 Des 2026 ~15:45 WIB)

`check --kit . --repo entry --worktree` → **4 passed, 1 failed,
15 skipped, 5 checked at submission** (pola target).

- pass: competition_open, snapshot (24 file, 410.025 B),
  license_osi (MIT), entrypoint (main.ts, node22).
- FAIL: transcripts_present — wajar sebelum bundle; bundle dibuat
  saat submit (seperti v1).
- 5 at-submission (repo_public, repo_owner, repo_created_after_open,
  commit_in_repo, duplicate_snapshot) — normal, dicek server saat
  submit.

Catatan: kit CLI lokal (5e50ff06885e) bukan yang disajikan situs
saat ini (473dadb24780) — level sama (92), hanya rebuild command
line. v1 dikirim dengan salinan kit yang sama dan lolos.

## Ukuran & batas

- Entry total 448K (batas 48 MiB); 24 file (batas 993);
  `game/index.html` 869 B (batas 1 MiB).
- Screenshot 58–86 KB per file (batas 256 KiB), 1280×720.
- Tidak ada referensi jaringan di game; semua aset lokal di `game/`.
- `.makefun/owner.json` berisi wallet
  CSvc8pEZnYHMNQpAyS2j7FFF2Hu8jvBFFnsc2LQVL3By.

## Batas yang diketahui (jujur)

- Musik prosedural (bukan rekaman): melodi 8 not yang berulang,
  variasi terbatas — tapi tempo dan pola berubah tiap gelombang.
- Bot keseimbangan tidak memakai power-up secara aktif (hanya
  mengambil yang dilewati) — skor manusia yang memanfaatkan
  power-up + kartu bisa lebih tinggi.
- Layar peningkatan dijeda sepenuhnya saat memilih kartu — sengaja
  (memberi waktu berpikir), bukan bug.
- `5-upgrade.jpg` tidak masuk 4 screenshot kiriman; sistem kartu
  tetap terlihat di README dan bisa dilihat juri saat bermain.
