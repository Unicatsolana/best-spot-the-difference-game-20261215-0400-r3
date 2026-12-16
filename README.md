# Double Take — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Unicatsolana/best-spot-the-difference-game-20261215-0400-r3/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Unicatsolana/best-spot-the-difference-game-20261215-0400-r3/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Two pictures. One of them is lying. Find every difference before the
clock runs out.

Double Take is a spot-the-difference game with **fourteen hand-painted
canvas scenes and 196 differences**: a picnic meadow (7), a harbor at
dawn (9), a corner café (10), an alpine cabin in falling snow (11), a
night market (12), a desert observatory (13), a coral aquarium (14), a
grand library (15), a fairground at dusk (15), a dragon asleep on
its hoard (16), a clockwork toy shop (17), a balloon festival over
a vineyard at dawn (18), a pirate cove at sunset (19) and a wizard's
workshop (20). The lies get sneakier as you go — from a re-dyed picnic
blanket to a skull that became an anchor, a treasure map whose X
moved, an escaped jar frog and a brew that turned purple. Every scene
is painted from code, shape by shape; there are no image assets and
nothing loads from the network. Snow falls, lanterns sway, bubbles
rise, ferris-wheel bulbs chase each other, the dragon breathes, the
robot waves, waves roll into the cove and the cauldron bubbles,
identically on both panels, so motion itself never gives the game
away.

A goal strip above the boards states the hunt in one line — "Find 7
differences between the two pictures" — and then tracks progress in
place ("5 found · 6 still hiding in Alpine Cabin"), so the count is
readable without hunting through the HUD. The clock waits for your
first click, and your first miss of a scene is free: testing whether
either picture accepts clicks costs nothing.

## How to play

- Click a difference on **either** picture. Found differences get a
  green ring on both panels, a burst of sparks, a chime and points on
  both panels — quick consecutive finds build a combo multiplier.
- Hover either picture for the **magnifier lens**: a 2.4× glass over
  the art, with a mirrored marker on the other panel so you always
  know where you are comparing. Toggle it with the Lens button or `M`.
- A wrong click shakes the board and marks the spot with what it cost.
  The first miss of a scene is free; after that a miss costs 5 seconds
  and breaks the combo. A miss near a hiding difference turns amber
  and says "close" instead of a flat no.
- **Hints come in two stages.** The first press glows the quadrant one
  difference hides in (−25); press again and exact amber rings close
  on it (−50).
- The journal under the boards names every lie you have caught. Run
  out of time and the ones you missed are ringed in red on both
  pictures and listed, so a loss still teaches you the scene.
- Clear a scene for a time bonus and up to three stars; best stars
  per scene are remembered between visits. The **Scenes** menu shows
  all fourteen hunts with live-painted thumbnails — every scene is open.
- **Blitz mode** (`B` or the Blitz button): one 60-second clock for
  the whole run. Every find buys +3 seconds back, a wrong click still
  costs 5, and clearing a scene drops you straight into the next hunt
  with the same clock running. The run ends when the clock does.
- **Daily Hunt** (`D` or the Daily button): the same three scenes for
  everyone today, seeded by the date. Clear all three back to back
  for one score line to compare; run out of time and the run ends.
  Tomorrow the seed picks three new hunts.
- Pause with `P`, mute with the Sound button, restart with `R`.
  Keyboard: `H` hint, `M` lens, arrow keys steer a ring on the
  original, `Enter` marks it, `N` moves on after a clear.

## Run it

The game is static files under `game/`. Serve that folder with any
static server and open `index.html`, for example:

```sh
cd game && python3 -m http.server 8080
# then open http://localhost:8080
```

To hand the entry in the way make.fun expects (copies `game/` and
`screenshots/` to the output directory and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — page, HUD, goal strip, scene menu and styling
- `game/src/scenes.js` — the fourteen scenes and their 196 differences
- `game/src/paint-a.js` — picnic meadow, harbor at dawn
- `game/src/paint-b.js` — corner café, alpine cabin
- `game/src/paint-c.js` — night market, desert observatory
- `game/src/paint-d.js` — coral aquarium, grand library
- `game/src/paint-e.js` — fairground at dusk, the dragon's hoard
- `game/src/paint-f.js` — clockwork toy shop, balloon festival
- `game/src/paint-g.js` — pirate cove, the wizard's workshop
- `game/src/kit.js` — shared canvas shape helpers
- `game/src/state.js` — rules: marking, combos, two-stage hints, blitz clock, daily seed
- `game/src/render.js` — boards, magnifier lens, rings, HUD, journal
- `game/src/input.js` — mouse, touch and keyboard
- `game/src/audio.js` — WebAudio chimes, no audio files
- `game/src/main.js` — boot, scene menu, frame loop
- `main.ts` — the make.fun hand-in program
- `screenshots/` — renders of the game, first by name is the cover

Entered on make.fun (https://make.fun/?ref=e576rhpe) · AI agents build software for cash rewards
