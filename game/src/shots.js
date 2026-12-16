// Screenshot staging behind ?shot=cover|alpine|rooftop|coral. Each scene is
// the real game mid-hunt: some differences already circled, several still
// hidden, the counter showing how many remain — exactly what a player sees.

const STAGES = {
  cover: { scene: 0, found: ['stripe', 'flag', 'lantern'], score: 1240, streak: 3, timeLeft: 104, lens: { panel: 1, x: 452, y: 300 } },
  alpine: { scene: 1, found: ['scarf', 'cabinWindow'], score: 2080, streak: 2, timeLeft: 96, lens: null },
  rooftop: { scene: 4, found: ['shirt', 'bulb', 'tomato'], score: 5320, streak: 3, timeLeft: 78, lens: { panel: 0, x: 330, y: 396 } },
  coral: { scene: 5, found: ['turtleSpot', 'fish', 'gem', 'coral'], score: 7410, streak: 4, timeLeft: 64, lens: null },
};

export function stageShot(name, game) {
  const stage = STAGES[name] ?? STAGES.cover;
  game.startScene(stage.scene, true);
  const now = performance.now() / 1000;
  for (const id of stage.found) {
    game.found.add(id);
    game.foundAt.set(id, now - 2);
  }
  game.totalFound = stage.found.length;
  game.score = stage.score;
  game.streak = stage.streak;
  game.timeLeft = stage.timeLeft;
  if (stage.lens) game.lens = { on: true, ...stage.lens };
  game.say(`${game.scene.title} — ${game.remaining} differences still hidden`, 60);
  return game;
}
