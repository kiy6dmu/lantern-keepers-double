// Screenshot staging behind ?shot=cover|alpine|rooftop|coral|market|railway|winter|library.
// Each scene is
// the real game mid-hunt: some differences already circled, several still
// hidden, the counter showing how many remain — exactly what a player sees.
// Staging keeps the pictures themselves unobstructed: no toast banner over
// the art, and the brass lens appears once, parked over a planter where it
// magnifies detail without covering any still-hidden difference.

const STAGES = {
  // Harbor at Brisk pace, three circled, sparkle still falling on the flag.
  cover: {
    scene: 0, found: ['stripe', 'flag', 'lantern'],
    score: 1240, streak: 3, timeLeft: 104, difficulty: 2, lens: null, sparkle: 'flag',
  },
  // Alpine with the lantern hint glowing on the snowcap difference.
  alpine: {
    scene: 1, found: ['scarf', 'cabinWindow', 'sled'],
    score: 2080, streak: 2, timeLeft: 96, difficulty: 1, lens: null, hint: 'snowcap',
  },
  // Rooftop with the lens over the tomato planter, magnifying a difference
  // already circled; every still-hidden difference stays fully visible.
  rooftop: {
    scene: 4, found: ['shirt', 'tomato', 'catTail'],
    score: 5320, streak: 3, timeLeft: 78, difficulty: 1, lens: { panel: 0, x: 108, y: 386 },
  },
  // Coral cove, three circled and five still hiding in the blue.
  coral: {
    scene: 5, found: ['turtleSpot', 'fish', 'coral'],
    score: 7410, streak: 4, timeLeft: 64, difficulty: 1, lens: null,
  },
  // Night market, the new seventh scene: gate lantern, oranges and the cat
  // circled; awning, pennant, sign, window and steamer still hiding.
  market: {
    scene: 6, found: ['bigLantern', 'oranges', 'cat'],
    score: 8960, streak: 3, timeLeft: 92, difficulty: 1, lens: null,
  },
  // Autumn railway, the eighth scene.
  railway: {
    scene: 7, found: ['carColor', 'hat', 'pumpkinFace'],
    score: 10480, streak: 3, timeLeft: 84, difficulty: 1, lens: null,
  },
  // Winter village rink, the new ninth scene: clock, scarf and star circled;
  // window, smoke, lamp, pennant and dog still hiding in the snow.
  winter: {
    scene: 8, found: ['clock', 'scarf', 'star'],
    score: 11860, streak: 3, timeLeft: 88, difficulty: 1, lens: null,
  },
  // Fireside library, the new tenth scene: book, globe and cat circled;
  // curtain, star, clock, candle and cup still hiding in the firelight.
  library: {
    scene: 9, found: ['book', 'globe', 'cat'],
    score: 13240, streak: 3, timeLeft: 82, difficulty: 1, lens: null,
  },
};

export function stageShot(name, game) {
  const stage = STAGES[name] ?? STAGES.cover;
  game.difficulty = stage.difficulty;
  game.startScene(stage.scene, true);
  const now = performance.now() / 1000;
  for (const id of stage.found) {
    game.found.add(id);
    game.foundAt.set(id, now - 2);
  }
  game.totalFound = stage.scene * 8 + stage.found.length;
  game.runBestStreak = stage.streak;
  game.clock = 14; // freeze ambient animation at a lively, deterministic phase
  game.score = stage.score;
  game.streak = stage.streak;
  game.bestStreak = stage.streak;
  game.timeLeft = stage.timeLeft;
  if (stage.lens) game.lens = { on: true, ...stage.lens };
  if (stage.hint) {
    game.hintId = stage.hint;
    game.hintUntil = now + 60;
  }
  if (stage.sparkle) {
    const d = game.scene.diffs.find((v) => v.id === stage.sparkle);
    game.burst(0, d.x, d.y);
    game.burst(1, d.x, d.y);
    for (const p of game.particles) p.born = now - 0.3;
  }
  // No toast in screenshots: the header counter already says how many remain,
  // and the pictures stay fully visible.
  game.message = '';
  game.messageUntil = 0;
  return game;
}
