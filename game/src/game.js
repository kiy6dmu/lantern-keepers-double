// Game state and rules: eight scenes, eight differences each, a clock that
// wrong clicks and hints can hurt, streaks that pay, a lens for close work,
// three difficulties (D), a title screen, run-wide stats for the clear/win
// summaries, and confetti when a scene clears.

import { RULES, DIFFICULTIES } from './config.js';
import { SCENES } from './scenes.js';

export class Game {
  constructor(onEvent) {
    this.onEvent = onEvent ?? (() => {});
    this.sceneIndex = 0;
    this.difficulty = 1; // index into DIFFICULTIES
    this.score = 0;
    this.totalFound = 0;
    this.runBestStreak = 0;
    this.runHints = 0;
    this.runWrong = 0;
    this.clock = 0; // shared ambient-animation clock, frozen while paused
    this.state = 'title'; // title | play | clear | over | win | paused
    this.lens = { on: false, panel: 0, x: 300, y: 235 };
    this.cursor = { panel: 0, x: 300, y: 235, visible: false };
    this.message = '';
    this.messageUntil = 0;
    this.startScene(0, true);
    this.state = 'title';
    this.message = '';
    this.messageUntil = 0;
  }

  get scene() {
    return SCENES[this.sceneIndex];
  }

  get remaining() {
    return this.scene.diffs.length - this.found.size;
  }

  get difficultyName() {
    return DIFFICULTIES[this.difficulty].name;
  }

  startScene(index, resetScore = false) {
    this.sceneIndex = Math.max(0, Math.min(SCENES.length - 1, index));
    if (resetScore) {
      this.score = 0;
      this.totalFound = 0;
      this.runBestStreak = 0;
      this.runHints = 0;
      this.runWrong = 0;
    }
    this.found = new Set();
    this.foundAt = new Map();
    this.streak = 0;
    this.bestStreak = 0;
    this.hintsUsed = 0;
    this.wrongClicks = 0;
    this.sceneSeconds = Math.round(this.scene.seconds * DIFFICULTIES[this.difficulty].time);
    this.timeLeft = this.sceneSeconds;
    this.hintId = null;
    this.hintUntil = 0;
    this.wrongMarks = [];
    this.particles = [];
    this.state = 'play';
    this.say(`${this.scene.title} — find ${this.scene.diffs.length} differences`, 3.2);
  }

  say(text, seconds = 2.4) {
    this.message = text;
    this.messageUntil = performance.now() / 1000 + seconds;
  }

  /** A click (or Enter) at panel-space x,y on panel 0 (left) or 1 (right). */
  pick(panel, x, y) {
    if (this.state === 'title') {
      this.startScene(0, true);
      this.onEvent('click', this.scene.title);
      return;
    }
    if (this.state === 'clear') return this.next();
    if (this.state === 'over') return this.restartScene();
    if (this.state === 'win') return this.startScene(0, true);
    if (this.state !== 'play') return;
    const now = performance.now() / 1000;
    const hit = this.scene.diffs.find(
      (d) => !this.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
    );
    if (hit) {
      this.found.add(hit.id);
      this.foundAt.set(hit.id, now);
      this.totalFound += 1;
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      this.runBestStreak = Math.max(this.runBestStreak, this.streak);
      const gained = Math.round(
        (RULES.findPoints + (this.streak - 1) * RULES.streakBonus)
        * DIFFICULTIES[this.difficulty].score,
      );
      this.score += gained;
      if (this.hintId === hit.id) this.hintId = null;
      this.burst(panel, hit.x, hit.y);
      this.burst(1 - panel, hit.x, hit.y);
      this.say(`Found: ${hit.label}  +${gained}`, 2.6);
      this.onEvent('find', `${hit.label}. ${this.remaining} to find.`);
      if (this.remaining === 0) this.clearScene();
    } else {
      const already = this.scene.diffs.some(
        (d) => this.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
      );
      if (already) {
        this.say('Already circled — keep hunting', 1.6);
        return;
      }
      this.streak = 0;
      this.wrongClicks += 1;
      this.timeLeft = Math.max(0, this.timeLeft - RULES.wrongClickSeconds);
      this.wrongMarks.push({ panel, x, y, at: now });
      this.say(`Nothing there — ${RULES.wrongClickSeconds} seconds gone`, 1.8);
      this.onEvent('wrong', `Nothing there. ${Math.ceil(this.timeLeft)} seconds left.`);
      if (this.timeLeft <= 0) this.timeUp();
    }
  }

  burst(panel, x, y, count = 16) {
    const colors = ['#f2c14e', '#57e389', '#ff8fab', '#6ee7ff', '#ffd76a'];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      this.particles.push({
        panel, x, y,
        vx: Math.cos(a) * (36 + (i % 5) * 14),
        vy: Math.sin(a) * (36 + (i % 5) * 14) - 24,
        born: performance.now() / 1000,
        color: colors[i % colors.length],
      });
    }
  }

  /** Restart the current scene without double-counting finds already made. */
  restartScene() {
    if (this.state === 'play' || this.state === 'paused' || this.state === 'over') {
      this.totalFound -= this.found.size;
    }
    this.startScene(this.sceneIndex);
  }

  /** D: cycle Relaxed -> Standard -> Brisk, restarting the scene at the new pace. */
  cycleDifficulty() {
    this.difficulty = (this.difficulty + 1) % DIFFICULTIES.length;
    const d = DIFFICULTIES[this.difficulty];
    if (this.state === 'title') {
      this.sceneSeconds = Math.round(this.scene.seconds * d.time);
      this.timeLeft = this.sceneSeconds;
      this.onEvent('click', `${d.name} difficulty.`);
      return;
    }
    this.restartScene();
    this.say(`${d.name} pace — ${this.sceneSeconds}s on the clock, finds pay ×${d.score}`, 3);
    this.onEvent('click', `${d.name} difficulty.`);
  }

  hint() {
    if (this.state !== 'play' || this.remaining === 0) return;
    const left = this.scene.diffs.filter((d) => !this.found.has(d.id));
    const pick = left[Math.floor(Math.random() * left.length)];
    this.hintId = pick.id;
    this.hintUntil = performance.now() / 1000 + 2.6;
    this.hintsUsed += 1;
    this.streak = 0;
    this.score = Math.max(0, this.score - RULES.hintCost);
    this.say(`The lantern glows near one difference  −${RULES.hintCost}`, 2.4);
    this.onEvent('hint', 'A hint glows on both pictures.');
  }

  clearScene() {
    this.runHints += this.hintsUsed;
    this.runWrong += this.wrongClicks;
    const bonus = Math.ceil(this.timeLeft) * RULES.sceneClearBonusPerSecond;
    this.score += bonus;
    this.clearBonus = bonus;
    // confetti over both pictures to celebrate the clear
    for (const panel of [0, 1]) {
      for (const [x, y] of [[150, 140], [300, 100], [450, 140], [220, 240], [390, 240]]) {
        this.burst(panel, x, y, 22);
      }
    }
    if (this.sceneIndex === SCENES.length - 1) {
      this.state = 'win';
      this.onEvent('clear', `Every scene cleared. Final score ${this.score}.`);
    } else {
      this.state = 'clear';
      this.onEvent('clear', `${this.scene.title} cleared. Time bonus ${bonus}.`);
    }
  }

  timeUp() {
    this.state = 'over';
    this.onEvent('over', `Time up on ${this.scene.title}, ${this.remaining} still hidden.`);
  }

  next() {
    this.startScene(this.sceneIndex + 1);
    this.onEvent('click', this.scene.title);
  }

  togglePause() {
    if (this.state === 'play') this.state = 'paused';
    else if (this.state === 'paused') this.state = 'play';
  }

  tick(dt) {
    if (this.state !== 'paused') this.clock += dt;
    const now = performance.now() / 1000;
    this.wrongMarks = this.wrongMarks.filter((m) => now - m.at < 0.9);
    this.particles = this.particles.filter((p) => now - p.born < 0.85);
    if (this.state !== 'play') return;
    this.timeLeft -= dt;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.timeUp();
    }
  }
}
