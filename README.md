# The Moonlit Menagerie — Four Rooms, Forty-Eight Secrets

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/TBS0011/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/TBS0011/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

An original spot-the-difference game for [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
At midnight a small museum rearranges itself. You are the night curator:
compare each pair of paintings, find twelve changes, and restore four rooms
before dawn.

## The rooms

1. **The Clockwork Greenhouse** — brass gears, a rose window, an owl, a luna moth and a cat with a ribbon.
2. **The Harbor Festival** — fireworks, a tall ship, a moon market, a lighthouse and a very patient gull.
3. **The Alchemist's Kitchen** — potion shelves, a specimen jar, blue-or-orange hearth flames and a clockwork mouse.
4. **The Moonlit Museum Hall** — an orrery, a griffin, floating crystals and a comet in the skylight.

Every scene is drawn from scratch with Canvas code. Both panels come from the
same renderer and deterministic seed; only the twelve declared differences
change. Hotspots are generous ellipses sized to the visible changed object.

## How to play

- Click either picture; both sides receive the same numbered gold ring.
- Consecutive finds build a combo. Misses cost points, and four seconds in Timed mode.
- Three hints per room circle a neighbourhood, never the exact answer.
- Scroll to zoom, drag to pan, double-click or `0` to reset.
- `WASD`/arrows move the reticle, `Tab` switches picture, `Enter` marks.
- `H` hint, `P` pause, `R` restart, `L` room map, `M` sound.
- Timed (5:00) or Cozy (no clock), stars, unlocks, best score and best time
  saved locally. Original WebAudio chimes, no assets, no network requests.

## Run it

Serve this directory with any static HTTP server and open `game/index.html`,
or build the competition output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
node tests/validate-entry.mjs
```

## Structure

- `game/src/difference-data.js` — rooms and elliptical hotspots
- `game/src/painting-primitives.js` — shared illustration language
- `game/src/scenes/` — one painter per room
- `game/src/main.js` — state, input, camera, HUD, room map and results
- `game/src/sound-and-save.js` — WebAudio chimes and defensive local save
- `tests/` — static validation and the real browser test log
