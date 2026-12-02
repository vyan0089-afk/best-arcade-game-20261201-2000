# WARNA! — Arena Samakan Warna (v3) — Self-Review

Scored 1–5 per judge criterion (RULES.txt order), only with measured evidence.
No score is claimed from an unmeasured impression; limits are stated where
they are.

## 1. Complete arcade game shown in screenshots — 5/5

- Score at top, lives (hearts) in a corner, wave number + formation name,
  game over showing final score: all four are visible in `1-action.jpg`
  (score 12,422; NYAWA 3 hearts; GELOMBANG 3, FORMASI: ZIGZAG) and in
  `3-gameover.jpg` (SKOR AKHIR 70 + stats line).
- Boss HP is also in the HUD (`4-boss.jpg`: BOS WARNA — HP 6/6).
- Title screen states the whole rule in one line (`2-title.jpg`).
- Deduction: none — every element the criterion names is in the screenshots.

## 2. Fun and depth — 4/5

- One rule learned in 10 s: "samakan warna, sentuh untuk makan; warna beda =
  mati" — stated on the title screen and as a one-line reminder under the
  arena; the rule reads from gameplay alone (same color = eaten, different =
  death).
- Readable escalating patterns: 5 NAMED formations (GARIS / CINCIN / ZIGZAG /
  SPIRAL / ULAR), named in the HUD and in the wave banner; enemy count grows
  (wave 1: 8, wave 3: 11–12), base speed rises with wave (config: 70 + 6/wave),
  shooters appear from wave 3, boss every 5th wave.
- Scoring pays for risk: base 10 × combo (unbounded chain) × NEKAT graze
  (up to ×5) × bonus-ring ×2, golden enemy 500, boss hit 250. Playtest
  measured combo ×21 and NEKAT ×2.5 in real frames; balance bot (teleport
  ceiling) reached 59,186 in 60 s at wave 7.
- Why not 5: no human playtest was run — the mastery curve over 100 rounds
  is inferred from the mechanics, not measured from a human player. The bot
  number is a ceiling under ideal play, not a human expectation.

## 3. Feel and polish — 5/5

- Instant restarts: R restarts in the same frame from play and from game over
  (playtest: "R restarts instantly — wave=1 score=0", "R from game over
  restarts").
- Same-frame controls: color switch is instant on key/button press (playtest
  passed key + click switching; input click queue added so fast clicks are
  never missed).
- Clear reason for every death: the hit banner names both colors
  ("BIRU ● menabrak KUNING ■-mu!") and the game-over screen repeats it with
  the final score; shield absorbs are announced ("PERISAI MENYERAP!").
- Pause (P), auto-pause on tab blur, mute (M), resize safety, key-spam
  safety: all passed in the 36/36 playtest. Idle player loses (homing bias),
  so standing still is punished, not rewarded.

## 4. Look and originality — 4/5

- Bold readable sprites: 3 flat high-contrast colors + distinct shapes
  (▲ ● ■) on indigo; player is a crowned, white-ringed orb with a face,
  clearly distinct from enemies; nearest wrong-color enemy pulses with a red
  threat ring; golden ★ enemy reads as special at a glance.
- Signature look: color-match touch-eat arena with named formations, NEKAT
  graze and bonus ring — not a copy of a known cabinet game (no cabinet game
  plays this way, to my knowledge — [ASUMSI], judged by me, not by the judge).
- Why not 5: the palette is deliberately flat and minimal; a richer visual
  treatment (background art, animated arena) could read even stronger in the
  contact sheet. The screenshots were all viewed directly and are dense with
  visible systems.

## 5. Structure — 5/5

- 14 source files, one clear job each, named for what they do (config,
  colors, formations, enemies, player, graze, boss, powerups, audio, input,
  render, hud, main, highscore). Dossier byte-identical across two runs.
  27 files / 385,290 bytes total, within all gates.

## Overall

Strongest on completeness, feel and structure (5/5); fun/depth and look at
4/5 with the stated, specific gaps (no human playtest; flat minimal palette).
Nothing here claims a judge score — the judge's verdict is only measurable in
the blind round.
