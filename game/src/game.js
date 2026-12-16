// Game state and rules: six scenes, eight differences each, a clock that
// wrong clicks and hints can hurt, streaks that pay, and a lens for close work.

import { RULES } from './config.js';
import { SCENES } from './scenes.js';

export class Game {
  constructor(onEvent) {
    this.onEvent = onEvent ?? (() => {});
    this.sceneIndex = 0;
    this.score = 0;
    this.totalFound = 0;
    this.state = 'play'; // play | clear | over | win | paused
    this.lens = { on: false, panel: 0, x: 300, y: 235 };
    this.cursor = { panel: 0, x: 300, y: 235, visible: false };
    this.message = '';
    this.messageUntil = 0;
    this.startScene(0, true);
  }

  get scene() {
    return SCENES[this.sceneIndex];
  }

  get remaining() {
    return this.scene.diffs.length - this.found.size;
  }

  startScene(index, resetScore = false) {
    this.sceneIndex = Math.max(0, Math.min(SCENES.length - 1, index));
    if (resetScore) {
      this.score = 0;
      this.totalFound = 0;
    }
    this.found = new Set();
    this.foundAt = new Map();
    this.streak = 0;
    this.bestStreak = 0;
    this.hintsUsed = 0;
    this.wrongClicks = 0;
    this.timeLeft = this.scene.seconds;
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
    if (this.state === 'clear') return this.next();
    if (this.state === 'over') return this.startScene(this.sceneIndex);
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
      const gained = RULES.findPoints + (this.streak - 1) * RULES.streakBonus;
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

  burst(panel, x, y) {
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      this.particles.push({
        panel, x, y,
        vx: Math.cos(a) * (36 + (i % 5) * 14),
        vy: Math.sin(a) * (36 + (i % 5) * 14) - 24,
        born: performance.now() / 1000,
      });
    }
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
    const bonus = Math.ceil(this.timeLeft) * RULES.sceneClearBonusPerSecond;
    this.score += bonus;
    this.clearBonus = bonus;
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
