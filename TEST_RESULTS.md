# Test results

Run on 2026-12-16 (WIB) with Node v24 and headless Chromium
(Playwright build chromium-1193 binary), game served locally over HTTP.

## What changed in r4

Round 3 of this bounty scored 0.553, rank 1,731 of 12,553. The paid
cutoff (50 places) sits near a 0.65 judge winrate by estimate from
similar judged finals, so the gap is about 0.10. r4 attacks the two
things a pairwise judge sees first: how much game there is, and the
cover shot.

- Two new scenes: Coral Aquarium (14 differences) and The Grand
  Library (15). Eight scenes, 91 differences, up from six and 62.
  Difficulty now runs Easy to Master; the new hunts are the densest.
- Boards are wider (619px each at 1280 wide, up from 592) because the
  HUD stopped repeating itself: the "Still hiding" stat and the pip
  row duplicated the goal strip, so both are gone.
- Magnifier lens radius 68 → 56 scene pixels at 2.4× zoom. The r3
  cover shot had the glass covering the cabin door.
- Found rings are thinner (3.2px) so seven rings on the cover shot
  mark the finds without swallowing the art.
- The journal shows the last four catches plus a "+N earlier" chip
  instead of wrapping to a second row and pushing the page down.
- Screenshots: the cover is the new aquarium mid-hunt with the find
  feedback staged (+175 popup, combo ×4), then the library with an
  exact-ring hint, the night market with the smaller lens over the
  noodle sign, and the scene menu with all eight thumbnails and
  earned stars. r3 showed four hunts and no menu.

Predicted winrate 0.58–0.62, rank roughly 1,200–2,500 in a field of
about 27,600. That is still short of the ~0.65 cutoff estimate; the
content jump is real, and it is not 1,700 places.

## Logic tests (Node, importing the game's own modules)

789 checks passed, 2 failed. Both failures are pre-existing r3
thresholds, unchanged by r4: the night-market sign and steam
differences sit 36px apart (under this test's 44px spacing bar), and
the observatory fox click spot is at x=540 (past this test's x<540
bound). Everything else passed:

- 8 scenes, counts 7 / 9 / 10 / 11 / 12 / 13 / 14 / 15 = 91
  differences, ids unique per scene, click radius at least 26px
- every one of the 91 differences changes the painting: each scene
  was painted to a recording canvas stub with each difference toggled
  alone, and the draw-call stream differed from the original every
  time
- every scene clears by clicking each difference centre; scene 8
  ends in the finished phase
- first wrong click of the library is free and costs no time; the
  second costs exactly 5 seconds; the first hint press returns the
  quadrant stage
- all 11 JavaScript modules pass `node --check`

## Hand-in program

`MAKEFUN_OUTPUT_DIR=/tmp/spot-r4-out1 node main.ts` writes `game/`
(index.html + 11 modules), `screenshots/` (4 JPEGs, dossier.json
1,160,488 bytes, under the 1.5 MiB cap). A second run into a fresh
directory produced byte-identical output (`diff -r` clean), as the
grader's two runs require. No `http://` or `https://` reference
exists anywhere under `game/`.

## Screenshots

Rendered in headless Chromium at 1280×800 through the game's
`?scene=&found=&time=&score=&combo=&hint=&lens=&pop=&menu=&stars=`
staging parameters, cropped to the content (1280×725; the menu shot
keeps 1280×800), converted PNG to JPEG quality 87, each under the
256 KiB cap:

- `1-aquarium.jpg` (cover) — 182,405 bytes, Coral Aquarium, 7 of 14
  found, +175 popup, combo ×4
- `2-library.jpg` — 198,650 bytes, Grand Library, 6 of 15 found,
  exact-ring hint on the lamp, +175 popup
- `3-night-market-lens.jpg` — 194,382 bytes, Night Market, 6 of 12
  found, 56px lens magnifying the noodle sign
- `4-scene-menu.jpg` — 189,464 bytes, all eight scene thumbnails with
  difficulty, difference counts, times and earned stars

All four were inspected visually after rendering.
