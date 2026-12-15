# Test results

Run on 2026-12-16 (WIB) with Node v24.22.1 and headless Chromium
(Playwright build chromium-1193 binary), game served locally over HTTP.

## What changed in r3

Entry 1 of round 2 scored 0.422, rank 9,833 of 11,621. The paid
cutoff for this bounty (50 paid places, 24,852 submissions) sits near
a 0.95 judge winrate by estimate, so the gap is about 0.53 — these
changes do not close it. They fix the first ten seconds and the
cover shot, which is where a judge forms the score:

- Goal strip above the boards: "Find 7 differences between the two
  pictures · Click either picture · the clock starts on your first
  click · your first miss is free", then progress in place
  ("5 found · 6 still hiding in Alpine Cabin").
- The clock does not tick until the first click or hint of a scene.
- The first wrong click of a scene is free; later misses cost the
  same 5 seconds as before.
- Wrong clicks mark the board with what they cost ("free miss",
  "−5s"); a miss near a hiding difference turns amber and says
  "close".
- Score popups appear on both panels, matching the rings.
- Magnifier lens radius 88 → 68 scene pixels. At 88 the glass
  covered a third of the twin panel in the cover shot.
- Header, HUD and spacing tightened so the whole first screen,
  keyboard line included, fits 1280×800.

Predicted rank: 15,000–21,000 of 24,852. Entry 1's percentile
(9,833 of 11,621) maps to roughly 21,000 in this field; the changes
above are worth something in a pairwise read, not 20,000 places.
Paid places end at 50. This entry is not close to the cutoff.

## Logic tests (Node, importing the game's own modules)

41 checks, 41 passed:

- 6 scenes, counts 7 / 9 / 10 / 11 / 12 / 13 = 62 differences, ids
  unique per scene, click spots inside the 560×420 scene, click
  radius at least 26px
- clock does not start at boot; a 10-second tick before the first
  click costs nothing; the first click starts the clock (+100);
  a quick second find builds the combo (+125); re-marking registers
  `already` with no penalty
- first wrong click returns `wrong-free` and costs no time; the
  second costs exactly 5 seconds; a click 50px from the kite centre
  (outside its 38px radius, inside radius + 34) is flagged close,
  and the mark carries `close` and `free` for the renderer
- two-stage hint: stage 1 −25 and starts the clock, cooldown blocks
  a re-press, stage 2 rings the same difference at −50
- pause freezes the clock and blocks marking; resume restores both
- finding every difference clears scene 1; clearing scene 6
  finishes the game
- time-up fires from the clock reaching zero and from a wrong
  click's 5-second penalty crossing zero

The r2 browser interaction pass (10 CDP checks) was not re-run for
r3. Instead the game was rendered in headless Chromium and inspected:
the unstaged first screen (goal strip readable, clock at 2:00, whole
page inside 1280×800) and all four staged screenshots below.

## Hand-in program

`MAKEFUN_OUTPUT_DIR=/tmp/spot-r3-out1 node main.ts` writes `game/`
(index.html + 10 modules), `screenshots/` (4 JPEGs) and
`dossier.json` (1,136,255 bytes, under the 1.5 MiB cap). A second run
into a fresh directory produced byte-identical output (`diff -r`
clean), as the grader's two runs require.

No `http://` or `https://` reference exists anywhere under `game/`;
the page loads only its own modules. All 10 JavaScript modules pass
`node --check`. `main.ts` itself fails `node --check` on its
TypeScript type import and is verified by executing it, above; the
file is unchanged from r2.

## Screenshots

Regenerated for r3 in headless Chromium at 1280×800, staged mid-hunt
through the game's `?scene=&found=&time=&score=&combo=&hint=&lens=`
parameters, converted PNG to JPEG (quality 87) to stay under the
256 KiB cap:

- `1-alpine-lens.jpg` (cover) — 196,837 bytes, Alpine Cabin, 5 of 11
  found, smaller magnifier lens over the wreath, combo ×3, goal strip
  reading "5 found · 6 still hiding in Alpine Cabin"
- `2-harbor-hint.jpg` — 178,502 bytes, Harbor at Dawn, 4 of 9 found,
  exact-ring hint pulsing on the cottage window
- `3-night-market.jpg` — 193,067 bytes, Night Market, 6 of 12 found,
  combo ×4
- `4-observatory.jpg` — 196,205 bytes, Desert Observatory, 8 of 13
  found, quadrant hint glowing bottom-left

The cover and the night-market shot were inspected visually after
regeneration, plus the unstaged first screen: both panels side by
side, green rings with tick badges on found differences in both
panels, goal strip, "Still hiding" counter, timer bar, combo and
score all readable, keyboard line inside the frame on the first
screen.
