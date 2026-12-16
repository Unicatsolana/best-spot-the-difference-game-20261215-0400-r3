# Test results

Run on 2026-12-16 (WIB) with Node v24 and headless Chromium
(Playwright build chromium-1193 binary), game served locally over HTTP.

## Quality audit: the number to beat

- Paid cutoff (50 places, field ~27,600): judge winrate ~0.65,
  estimated from similar judged finals.
- r3 scored 0.553, rank 1,731 of 12,553 — the only measured result.
  r5 (10 scenes, 122 differences, Blitz mode) was predicted
  0.60–0.65, central 0.62, gap 0.00–0.05, rank 800–1,800: a
  predicted loss, still unmeasured.
- r6 prediction: winrate 0.61–0.66, central estimate 0.63. Gap to
  the 0.65 cutoff: −0.01 to 0.04, central 0.02. Predicted rank
  roughly 600–1,500 of ~27,600. The two new scenes close about a
  third of r5's central gap on paper; the central estimate stays
  below the cutoff, so this round is still most likely outside the
  50 paid places. Nobody should read it as a predicted win.

What r6 adds over r5, in the order a pairwise judge sees it:

- Cover shot: Balloon Festival mid-blitz instead of the fairground.
  Two big balloons, four small ones, a banner plane, a windmill, a
  festival gate and sunflowers fill both panels; 11 of 18 differences
  are ringed, combo ×5, and the find popup reads "+175 · +3s" on
  both panels. The header and goal strip state the counts outright:
  "scene 12 of 12", "12 scenes, 157 differences", "BLITZ · 7 still
  hiding".
- Content: two new hand-painted scenes, The Clockwork Toy Shop (17
  differences) and Balloon Festival (18). Twelve scenes, 157
  differences, up from ten and 122. The menu shot shows all twelve
  thumbnails in a 6×2 grid with difficulty, counts, times and stars.
- Second shot is the toy shop with the magnifier lens over the castle
  flag on the twin, exact-ring hint on the train engine, 8 of 17
  found. Third shot stays the dragon's hoard; the aquarium lens shot
  is dropped because the toy shop now carries the lens.

## Logic tests (Node, importing the game's own modules)

1,874 checks passed, 0 failed:

- 12 scenes, counts 7 / 9 / 10 / 11 / 12 / 13 / 14 / 15 / 15 / 16 /
  17 / 18 = 157 differences, ids unique per scene, click radius at
  least 26px, every centre inside the 560×420 scene
- every one of the 157 differences changes the painting: each scene
  was painted to a recording canvas stub with each difference toggled
  alone, and the draw-call stream differed from the original every
  time; repainting at a fixed time value is identical
- no click is ambiguous: every pair of centres in a scene sits
  farther apart than the smaller click radius. Closest pair in the
  new scenes is 45.2px (toy-shop doll dress / castle flag) and
  54.0px (balloon-festival clock hands / banner letter); the closest
  pair overall is the pre-existing night-market sign/steam at 36px
- every scene clears by clicking each difference centre; scene 12
  ends in the finished phase
- classic rules unchanged: first wrong click of the library is free,
  the second costs exactly 5 seconds, first hint press returns the
  quadrant stage, classic clear still pays the time bonus
- blitz rules on the new final scene: clock starts at 60, a find
  buys exactly +3 seconds and the mark carries the bonus for the
  popup, the clock caps at 90, first miss free and second miss −5s,
  clearing pays no time bonus and finishes the run
- all 13 JavaScript modules pass `node --check`

## Hand-in program

`MAKEFUN_OUTPUT_DIR=/tmp/spot-r6-out1 node main.ts` writes `game/`
(index.html + 13 modules), `screenshots/` (4 JPEGs) and
dossier.json at 1,387,192 bytes, under the 1.5 MiB cap. A second run
into a fresh directory produced byte-identical output (`diff -r`
clean), as the grader's two runs require. No `http://` or `https://`
reference exists anywhere under `game/`.

## Screenshots

Rendered in headless Chromium at 1280×900 through the game's
`?scene=&found=&time=&score=&combo=&hint=&lens=&pop=&menu=&stars=&blitz=`
staging parameters, cropped to the content (1280×762; the menu shot
keeps 1280×860), converted PNG to JPEG quality 87, each under the
256 KiB cap:

- `1-balloon-blitz.jpg` (cover) — 240,841 bytes, Balloon Festival in
  blitz, 11 of 18 found, +175 · +3s popup on both panels, combo ×5,
  0:47 on the clock
- `2-toy-shop-lens.jpg` — 245,576 bytes, The Clockwork Toy Shop, 8 of
  17 found, magnifier lens over the castle flag on the twin,
  exact-ring hint on the train engine, +175 popup
- `3-dragon-hoard.jpg` — 207,612 bytes, The Dragon's Hoard, 7 of 16
  found, exact-ring hint on the tail tip, +175 popup
- `4-scene-menu.jpg` — 220,053 bytes, all twelve scene thumbnails
  with difficulty, difference counts, times and earned stars

All four were inspected visually after rendering. The toy-shop sign
star sits in the gap between TOY and SHOP, the castle flag flies left
so its click spot stays clear of the drum above it, and the festival
banner hangs high enough that its letter difference stays clear of
the clock tower face.
