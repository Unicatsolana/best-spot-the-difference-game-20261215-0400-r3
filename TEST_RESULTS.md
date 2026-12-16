# Test results

Run on 2026-12-16 (WIB) with Node v24 and headless Chromium
(Playwright build chromium-1193 binary), game served locally over HTTP.

## Quality audit: the number to beat

- Paid cutoff (50 places, field 27,591): judge winrate ~0.65,
  estimated from similar judged finals.
- r3 scored 0.553, rank 1,731 of 12,553 — the only measured result.
  r6 (12 scenes, 157 differences, Blitz mode) was predicted
  0.61–0.66, central 0.63, gap to cutoff 0.02 central, rank
  600–1,500: a predicted loss, still unmeasured.
- r7 prediction: winrate 0.62–0.67, central estimate 0.645. Gap to
  the 0.65 cutoff: −0.02 to 0.03, central 0.005. Predicted rank
  roughly 350–1,100 of 27,591. The two new scenes plus the Daily
  Hunt close most of r6's central gap on paper; the central estimate
  still sits just under the cutoff, so this round is still more
  likely outside the 50 paid places than inside. Nobody should read
  it as a predicted win.

What r7 adds over r6, in the order a pairwise judge sees it:

- Cover shot: The Wizard's Workshop mid-Daily-Hunt instead of the
  balloon festival. Owl in a party hat, potion shelves, arched
  window, bubbling cauldron, spell book and a sleeping cat fill both
  panels; 12 of 20 differences are ringed, combo ×5. The header and
  goal strip state the new counts and the new mode outright:
  "scene 14 of 14", "14 scenes, 196 differences", "DAILY HUNT · 8
  still hiding", "Scene 3 of 3 · same three hunts for everyone
  today", and the Daily button reads "Daily on · 3/3".
- Content: two new hand-painted scenes, Pirate Cove (19 differences:
  skull sail becomes an anchor, the treasure map's X moves, the GOLD
  sign flips) and The Wizard's Workshop (20: escaped jar frog, brew
  turns purple, constellation line missing). Fourteen scenes, 196
  differences, up from twelve and 157. The menu shot shows all
  fourteen thumbnails in a 7×2 grid.
- New mechanic, one line: **Daily Hunt** — the same three scenes for
  everyone today, seeded by the date; clear all three back to back
  for one score line, run out of time and the run ends. `D` key or
  the Daily button, goal strip and end cards carry the date.
- Second shot is Pirate Cove with the magnifier lens over the
  treasure map on the twin and exact-ring hint on the cannonballs,
  8 of 19 found. Third shot keeps the balloon festival in blitz;
  the dragon shot is dropped because the two new scenes carry more.

## Logic tests (Node, importing the game's own modules)

2,447 checks passed, 0 failed (r6: 1,874):

- 14 scenes, counts 7 / 9 / 10 / 11 / 12 / 13 / 14 / 15 / 15 / 16 /
  17 / 18 / 19 / 20 = 196 differences, ids unique per scene, click
  radius at least 26px, every centre inside the 560×420 scene
- every one of the 196 differences changes the painting: each scene
  was painted to a recording canvas stub with each difference toggled
  alone, and the draw-call stream differed from the original every
  time; repainting at a fixed time value is identical
- no click is ambiguous: every pair of centres in a scene sits
  farther apart than the smaller click radius. The closest pair
  overall is still the pre-existing night-market sign/steam at 36px
- every scene clears by clicking each difference centre; scene 14
  ends in the finished phase
- classic rules unchanged: first wrong click of the library is free,
  the second costs exactly 5 seconds, first hint press returns the
  quadrant stage
- blitz rules on the new final scene: clock starts at 60, a find
  buys exactly +3 seconds and the mark carries the bonus for the
  popup, the clock caps at 90, first miss free and second miss −5s,
  clearing pays no time bonus and finishes the run
- daily rules: same date gives the same 3-scene queue, scenes are
  distinct and in range, 30 December dates give at least 20 distinct
  queues, startDaily resets score and counters and uses the classic
  scene clock, legs 1–2 end cleared and leg 3 ends finished with
  score and finds accumulated across all three. The 2026-12-16
  queue is Balloon Festival · Night Market · Fairground at Dusk
- all 14 JavaScript modules pass `node --check`

## Hand-in program

`MAKEFUN_OUTPUT_DIR=/tmp/spot-r7-out1 node main.ts` writes `game/`
(index.html + 14 modules), `screenshots/` (4 JPEGs) and
dossier.json at 1,376,174 bytes, under the 1.5 MiB cap. A second run
into a fresh directory produced byte-identical output (`diff -r`
clean), as the grader's two runs require. No `http://` or `https://`
reference exists anywhere under `game/`.

## Screenshots

Rendered in headless Chromium at 1280×900 through the game's
`?scene=&found=&time=&score=&combo=&hint=&lens=&pop=&menu=&stars=&blitz=&daily=`
staging parameters, cropped to the content (1280×772; the menu shot
keeps 1280×826), converted PNG to JPEG quality 87, each under the
256 KiB cap:

- `1-wizard-daily.jpg` (cover) — 226,786 bytes, The Wizard's
  Workshop on leg 3 of the Daily Hunt, 12 of 20 found, combo ×5,
  3:34 on the clock
- `2-pirate-lens.jpg` — 212,307 bytes, Pirate Cove, 8 of 19 found,
  magnifier lens over the treasure map on the twin, exact-ring hint
  on the cannonballs, +175 popup
- `3-balloon-blitz.jpg` — 244,928 bytes, Balloon Festival in blitz,
  11 of 18 found, combo ×5, 0:46 on the clock
- `4-scene-menu.jpg` — 221,806 bytes, all fourteen scene thumbnails
  with difficulty, difference counts, times and earned stars

All four were inspected visually after rendering. The pirate GOLD
sign flips its board without mirroring the lettering, the setting
sun sits clear of the signpost, and the wizard cover shows the Daily
Hunt goal strip, the 14-scene header and the "Daily on · 3/3"
button in one frame.
