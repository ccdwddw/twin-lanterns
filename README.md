[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ccdwddw/twin-lanterns/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ccdwddw/twin-lanterns/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Twin Lanterns — Spot the Difference

A complete, original spot-the-difference game that runs offline in a desktop
browser from plain static files. Two near-identical picture-book scenes sit
side by side — the original and its twin — and the twin hides a handful of
changes: a colour swapped, something missing, something quietly added.
Click either picture where they differ to ring it on both.

## Play

Serve the `game/` folder with any static file server and open `index.html`,
or from the repository root:

```
node serve.ts
```

then open the printed address. No build step, no network requests, no
external assets — every scene is painted procedurally on canvas and every
sound is synthesized with WebAudio.

## The game

- **Four hand-painted scenes**, each with its own pool of 15–16 possible
  differences: *Harbor Lights* (dusk harbour, lighthouse, sailboat, dock
  cat), *Garden Picnic* (apple tree, teapot, cake, butterflies),
  *Night Market* (lantern strings, food stalls, steam) and *Forest Cabin*
  (fireflies, an owl, a deer in the clearing).
- **Three difficulties** — Easy deals 5 gentle differences, Normal 7 with
  some sneaky ones, Hard 10 including the subtlest tier. Each level is
  seeded, so the same seed always deals the same hunt.
- **A hunt with stakes**: a found/total counter with progress pips and a
  "remaining" pill, a timer running against par, hearts lost on wrong
  clicks (plus 5 seconds), and a hint that makes a lantern glow around one
  difference (plus 10 seconds).
- **Feel**: rings pop with a check badge on both panels, sparkles burst,
  a combo chime rises with quick finds, wrong clicks shake the panel and
  flash a red cross, and finishing earns a 1–3 star rating from your time,
  mistakes and hints.
- **Magnifier** lens for close study, synthesized chimes with a mute
  toggle, and keyboard shortcuts (`H` hint, `M` magnifier, `R` restart,
  `N` next scene, `1`/`2`/`3` difficulty).

## Layout

- `game/index.html`, `game/style.css` — page shell and dusk-indigo styling
- `game/src/scenes.js` — the four scene painters and their difference pools
- `game/src/paint.js` — shared canvas painting primitives
- `game/src/differences.js` — difficulties, seeded selection, hit-testing,
  star rating
- `game/src/game.js` — level state, render loop, markers, effects, HUD
- `game/src/sound.js` — WebAudio chimes, no audio files
- `game/src/main.js` — boot, controls, keyboard, screenshot staging
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the
  output directory and writes the dossier with `vendor/makefun-game.ts`
- `screenshots/` — real renders of the game (see `shots.json` for the
  staged states they were taken from)

## License

MIT — see `LICENSE`.
