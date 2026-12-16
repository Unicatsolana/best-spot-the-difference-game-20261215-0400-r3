# Test results

Run on 2026-12-16 (WIB) with Node v24 and headless Chromium
(Playwright build chromium-1193 binary), game served locally over HTTP.

## Quality audit: the number to beat

- Paid cutoff (50 places, field ~27,600): judge winrate ~0.65,
  estimated from similar judged finals.
- r3 scored 0.553, rank 1,731 of 12,553. r4 (8 scenes, 91
  differences) was predicted 0.58–0.62, gap 0.03–0.07, rank
  1,200–2,500: a predicted loss.
- r5 prediction: winrate 0.60–0.65, central estimate 0.62. Gap to
  the 0.65 cutoff: 0.00–0.05, central 0.03. Predicted rank roughly
  800–1,800 of ~27,600. That is measurably closer than r4 and still
  most likely outside the 50 paid places. Nobody should read this
  round as a predicted win.

What r5 adds over r4, in the order a pairwise judge sees it:

- Cover shot: the new fairground mid-blitz instead of the aquarium.
  Ferris wheel, carousel, coaster, stalls and balloons fill both
  panels; 10 of 15 differences are ringed, combo ×5, and the find
  popup reads "+175 · +3s". The goal strip and the controls both
  say Blitz, so the new mode is visible before any dossier text.
- Content: two new hand-painted scenes, Fairground at Dusk (15
  differences) and The Dragon's Hoard (16). Ten scenes, 122
  differences, up from eight and 91. The menu shot shows all ten
  thumbnails in a 5×2 grid.
- A real new mode: Blitz. One 60-second clock for the whole run,
  every find buys +3 seconds (clock capped at 90), a wrong click
  still costs 5 after the free first miss, clearing a scene drops
  straight into the next hunt with the same clock running, and the
  run ends when the clock does. Button or `B` toggles it; picking a
  scene from the menu or dots returns to classic hunts.

## Logic tests (Node, importing the game's own modules)

1,395 checks passed, 0 failed:

- 10 scenes, counts 7 / 9 / 10 / 11 / 12 / 13 / 14 / 15 / 15 / 16 =
  122 differences, ids unique per scene, click radius at least 26px,
  every centre inside the 560×420 scene
- every one of the 122 differences changes the painting: each scene
  was painted to a recording canvas stub with each difference toggled
  alone, and the draw-call stream differed from the original every
  time; repainting at a fixed time value is identical
- no click is ambiguous: every pair of centres in a scene sits
  farther apart than the smaller click radius. Closest pair in the
  new scenes is 50.5px (fairground string bulb / coaster car); the
  closest pair overall is the pre-existing night-market sign/steam
  at 36px
- every scene clears by clicking each difference centre; scene 10
  ends in the finished phase
- classic rules unchanged: first wrong click of the library is free,
  the second costs exactly 5 seconds, first hint press returns the
  quadrant stage, classic clear still pays the time bonus
- blitz rules: clock starts at 60, a find buys exactly +3 seconds
  and the mark carries the bonus for the popup, the clock caps at
  90, first miss free and second miss −5s, clearing pays no time
  bonus so the seconds carry into the next scene
- all 12 JavaScript modules pass `node --check`

## Hand-in program

`MAKEFUN_OUTPUT_DIR=/tmp/spot-r5-out1 node main.ts` writes `game/`
(index.html + 12 modules), `screenshots/` (4 JPEGs) and
dossier.json at 1,322,594 bytes, under the 1.5 MiB cap. A second run
into a fresh directory produced byte-identical output (`diff -r`
clean), as the grader's two runs require. No `http://` or `https://`
reference exists anywhere under `game/`.

## Screenshots

Rendered in headless Chromium at 1280×900 through the game's
`?scene=&found=&time=&score=&combo=&hint=&lens=&pop=&menu=&stars=&blitz=`
staging parameters, cropped to the content (1280×762; the menu shot
keeps 1280×860), converted PNG to JPEG quality 87, each under the
256 KiB cap:

- `1-fairground-blitz.jpg` (cover) — 251,646 bytes, Fairground at
  Dusk in blitz, 10 of 15 found, +175 · +3s popup, combo ×5, 0:47
  on the clock
- `2-dragon-hoard.jpg` — 207,810 bytes, The Dragon's Hoard, 7 of 16
  found, exact-ring hint on the tail tip, +175 popup
- `3-aquarium-lens.jpg` — 188,683 bytes, Coral Aquarium, 6 of 14
  found, magnifier lens over the shut treasure chest on the twin
- `4-scene-menu.jpg` — 217,405 bytes, all ten scene thumbnails with
  difficulty, difference counts, times and earned stars

All four were inspected visually after rendering. Two fixes came out
of that inspection: the fairground lamppost moved left so the ticket
booth stops hiding it, and the dragon's wing grew so the membrane
colour change reads at board size.
