# WARNA! — Arena Samakan Warna (v3) — Evidence

- Bounty: `best-arcade-game-20261201-2000` ($100, 50 paid). Entry closes 3 Des 2026 03:00 WIB.
- Built fresh from scratch (not an edit of v2). Work dir: `~/workspace/make-fun-arcade-v3/`.
- Rule in one line: **samakan warna, sentuh untuk makan; warna beda = mati.**

## What the game is

Player is a crowned orb that switches color (MERAH ▲ / BIRU ● / KUNING ■, keys
1-2-3 / J-K-L / on-screen buttons, instant switch). Touch a SAME-color enemy to
eat it (+points, combo chain). Touch a DIFFERENT color and you die, with the
reason named in the banner and on the game-over screen
("BIRU ● menabrak MERAH ▲-mu!"). Graze a wrong-color enemy closely for the
NEKAT multiplier (up to ×5). Golden enemy = wild, any color, 500 pts. Boss
every 5th wave = giant crowned disc cycling colors, damaged only by same-color
touch (HP 6). Win at wave 10 boss. 5 named formations (GARIS / CINCIN / ZIGZAG /
SPIRAL / ULAR) shown in the HUD. Bonus ring ×2 every 3rd wave. Upgrade cards
(pick 1 of 3) after each cleared wave. Power-ups: shield / life / magnet /
slow / star. Dash with i-frames. Procedural chiptune. Auto-pause on tab switch.
Mute (M), pause (P), instant restart (R). High score in localStorage (try/catch).
Palette: indigo `#17132e` + flat red `#ff4d5e` / blue `#3fa7ff` / yellow
`#ffc93c`. Player = white-ringed orb with crown + face. Nearest wrong-color
enemy pulses with a red threat ring.

## Files

- 27 files, 385,290 bytes total (kit check snapshot agrees exactly).
- `game/src/` = 14 files, one clear job each: config, colors, formations,
  enemies, player, graze, boss, powerups, audio, input, render, hud, main,
  highscore. `game/index.html`, `main.ts`, `serve.ts`, `README.md`, `LICENSE`,
  `vendor/makefun-game.ts`, `.makefun/owner.json`, `screenshots/` (4 files).

## Playtest — 36/36 PASS (final run)

`tools/playtest.mjs` (Playwright headless, Chromium 1255). Final run after all
fixes: **36/36 PASS, 0 console/page errors.** Log: `tools/playtest.log`.

Checks passed (grouped): title shows → start → enemies spawn → movement →
color switch (keys + click) → dash → eat → combo rises → foe hit loses a life
→ graze NEKAT ×2.5 → upgrade screen + card pick → bonus ring wave 3 → shooter
bolts → boss wave 5 HP 6 → boss kill → wave 6 → P pause/resume → blur
auto-pause → M mute/unmute → resize safe → key spam safe → R instant restart
(wave 1, score 0) → three hits reach game over → game over shows final score
+ reason ("Game over. Skor akhir 80. BIRU ● menabrak MERAH ▲-mu!") → high
score saved (80) → R from game over restarts → **beating wave 10 boss wins**
→ idle player loses.

Balance bot (60 s, teleport-assisted ideal play — a CEILING, not a human
proxy): **score 59,186, wave 7, game over, 0 errors.** v2's bot number
(3,580–3,920) was measured with a weaker, human-like bot, so the two numbers
are NOT comparable — no "15×" claim is made.

## Screenshots — 4 files, 1280×720, all viewed directly

All from real gameplay (scripted play, not mocks). Cover = first by name.

| File | Size | What it shows (verified by viewing) |
|---|---|---|
| `1-action.jpg` | 66,092 B | Wave 3 ZIGZAG, score 12,422, KOMBO ×21, NEKAT ×1.4, 11 enemies, bonus ring ×2, golden ★, magnet U power-up, PERISAI, player (blue, crowned) with threat ring on nearest foe, rule line legible |
| `2-title.jpg` | 88,187 B | Title WARNA!, 3 color orbs with names + keys, full rule, controls, "BARU di v3" line, "Tekan ENTER atau klik untuk mulai" |
| `3-gameover.jpg` | 51,589 B | GAME OVER, death reason "MERAH ▲ menabrak KUNING ■-mu!", SKOR AKHIR 70, stats (Gelombang 1 • Kombo terbaik ×3 • Dimakan 4 • NEKAT terbaik ×2.5), REKOR BARU!, "Tekan R untuk main lagi" |
| `4-boss.jpg` | 48,115 B | Wave 5, score 46,290, BOS WARNA — HP 6/6, boss (big yellow ■, crown, HP bar), player clearly visible, golden ★ enemies, magnet power-ups, KOMBO ×39 |

All ≤ 256 KiB. Visual fixes applied after review and re-shot: rule-reminder
line moved clear of the color buttons; popups clamped inside the arena so they
never clip over the HUD edge; boss shot retaken after the wave banner expired
with the player in plain sight; action shot picked from a 6-attempt loop (best
frame: combo ×21, NEKAT ×1.4).

## Determinism

`main.ts` run twice (MAKEFUN_OUTPUT_DIR=out1 / out2): `diff -r` clean —
**byte-identical**. Dossier 401,358 bytes (≤ 1.5 MiB). (out1/out2 removed after
the check; the clean diff is recorded here and in the shell log.)

## Kit check

`check --kit . --repo entry --worktree` (kit level 92), full log at
`../notes/kit-check.log`: **4 passed** (competition_open, snapshot 27 files /
385,290 B, license_osi MIT, entrypoint main.ts node22), **1 failed**
(transcripts_present — no bundle yet; expected before submit, the parent
bundles at submit time), 15 skipped, 5 checked at submission (repo_public,
repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot —
all only checkable once the repo exists on GitHub).

Note: the check output also carries the kit's "level 92 vs site 93, re-download
via curl | tar" note. Per standing rule this was NOT followed (v2 submitted
fine on the same level-92 kit; the note is a flagged instruction in the tool
output, not a step in this task).

## Bugs found and fixed during the build

- `COLOR_IDS` imported from the wrong module (player.js, boss.js, hud.js) —
  fixed to config.js.
- `VIEW_H` not imported in hud.js — first-frame exception killed the rAF loop.
- Fast mouse clicks missed (polled once per frame) — fixed with an input
  click queue consumed per frame.
- Shooters never spawned on wave 3 (conversion only applied to `drifter`) —
  fixed to any non-golden kind from wave 3.
- Idle player survived 45 s — real gameplay fix: enemies now drift toward the
  player with a small homing bias (golden flees).
- `heal()` debug-helper edit swallowed the `eatOnePrey() {` signature line —
  syntax error broke playtest run 6 (`window.__warna` undefined at first snap);
  signature restored, all files `node --check` clean, playtest re-run to 36/36.

## Known issues

None open. No console/page errors in the final playtest. No unmeasured claim
is made in this file: judge win rate and any predicted judge score are
unmeasurable locally (blind rounds; top 5 never visible) and are NOT claimed
here — see `../notes/eval-report.md`.
