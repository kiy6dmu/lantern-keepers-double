# lantern-keepers-double

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kiy6dmu/lantern-keepers-double/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kiy6dmu/lantern-keepers-double/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**The Lantern Keeper's Double** — a spot-the-difference hunt across six
hand-painted canvas scenes: a harbor at dawn, an alpine cabin, a desert
oasis, a mushroom forest under a crescent moon, a rooftop garden at dusk and
a coral cove. Each pair of near-identical pictures hides 8 differences — a
flag that changed colour, an owl that closed its eyes, a cat whose tail
curled higher. Circle them on either picture before the light fades; streaks
pay extra, wrong clicks cost 5 seconds, a hint makes the lantern glow for
150 points, and the brass lens magnifies wherever you point. Played with
mouse or keyboard (arrows + Enter, Tab swaps panels, H hint, L lens, P pause,
M mute, 1–6 jump scenes), with synthesized chimes and no network requests —
every scene is drawn by the game's own code.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` in a desktop browser. `node main.ts` hands the game
in: it copies `game/` and `screenshots/` to `/output` (or
`MAKEFUN_OUTPUT_DIR`) and writes the dossier with `vendor/makefun-game.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
