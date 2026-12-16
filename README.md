# lantern-keepers-double

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kiy6dmu/lantern-keepers-double/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kiy6dmu/lantern-keepers-double/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**The Lantern Keeper's Double** — a spot-the-difference hunt across ten
hand-painted canvas scenes: a harbor at dawn, an alpine cabin, a desert
oasis, a mushroom forest under a crescent moon, a rooftop garden at dusk, a
coral cove, a lantern-lit night market, an autumn railway past the pumpkin
patch, a winter village rink under its clock tower and a fireside library
between twin bookshelves. Each pair of near-identical pictures hides 8
differences — a flag that changed colour, an owl that closed its eyes, a cat
whose tail curled higher, a gate sign that swapped its star for a moon, a
tower clock showing the wrong hour, a cat asleep on the library rug. The scenes are
layered like picture-book plates — distant ridges and skylines behind the
action, sun-glitter on the harbor water, snow-dusted pines and a frozen pond
at the cabin, mist and ferns in the mushroom forest, a jellyfish drifting
over the coral, steamer baskets breathing over the market stalls, bunting
and lamp posts over the village ice, book spines and a globe by the library
fire — all of
it seeded and identical on both panels, so the only differences are the
eight planted ones, finished with a soft vignette and paper grain. And the
pictures live: snow falls on the cabin, fireflies wander the forest,
bubbles rise through the cove, petals drift through the market lamplight,
autumn leaves blow across the railway, skaters circle the rink through
falling snow and dust motes drift in the library firelight — every motion
runs on one shared clock, identical on both panels, so it never plants a ninth difference.
Circle them on either picture before the light fades; streaks pay extra,
wrong clicks cost 5 seconds, a hint makes the lantern glow for 150 points,
and the brass lens magnifies wherever you point. Three difficulties (D)
trade time against pay: Relaxed gives 40% more clock at 0.8× points, Brisk
cuts the clock to 0.72× and pays 1.5×. A title screen lists the ten
scenes, clearing one showers both pictures in confetti and sums up your
score, best streak and progress, and the finale tallies the whole hunt.
Played with mouse or keyboard (arrows + Enter, Tab swaps panels, H hint,
L lens, P pause, M mute, D difficulty, 1–0 jump scenes), with synthesized
chimes and no network requests — every scene is drawn by the game's own
code.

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
