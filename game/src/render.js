// Draws the whole stage: lantern-lit frame, header with score/clock/remaining
// counter, the two painted panels (ambient animation on the shared clock)
// with found markers, hint glow, lens, particles, footer buttons, the title
// screen and the clear/over/win summary overlays.

import { FIELD, PANEL, PALETTE, FONT, FONT_UI, RULES } from './config.js';
import { SCENES } from './scenes.js';
import { circle, ellipse, rr, ring, line, speckles, lantern, glow, panelFinish, rng, star } from './paint.js';
import { isMuted } from './audio.js';

export const BUTTONS = [
  { id: 'hint', x: 24, y: 640, w: 168, h: 46, label: () => `Hint  −${RULES.hintCost}  (H)` },
  { id: 'lens', x: 206, y: 640, w: 150, h: 46, label: (g) => `Lens ${g.lens.on ? 'on' : 'off'}  (L)` },
  { id: 'pause', x: 370, y: 640, w: 140, h: 46, label: (g) => (g.state === 'paused' ? 'Resume (P)' : 'Pause  (P)') },
  { id: 'restart', x: 524, y: 640, w: 150, h: 46, label: () => 'Restart scene' },
  { id: 'mute', x: 688, y: 640, w: 130, h: 46, label: () => (isMuted() ? 'Sound off (M)' : 'Sound on (M)') },
];

function text(ctx, str, x, y, size, color, align = 'left', font = FONT_UI, weight = 600) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function chip(ctx, x, y, w, label, value, accent = PALETTE.ink) {
  rr(ctx, x, y, w, 52, 12, PALETTE.chip);
  ctx.strokeStyle = PALETTE.chipEdge;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 52, 12);
  ctx.stroke();
  text(ctx, label, x + 14, y + 15, 12, PALETTE.muted);
  text(ctx, value, x + 14, y + 37, 22, accent);
}

// Scene selector dots in the footer; main.js hit-tests the same geometry.
export const SCENE_DOT = { x0: 856, step: 52, y: 663, r: 19 };

function panelOrigin(panel) {
  return { x: panel === 0 ? PANEL.leftX : PANEL.rightX, y: PANEL.top };
}

function drawPanel(ctx, game, panel, now) {
  const { x: ox, y: oy } = panelOrigin(panel);
  const scene = game.scene;
  // frame + shadow
  rr(ctx, ox - 7, oy - 7 + 8, PANEL.width + 14, PANEL.height + 14, 18, PALETTE.panelShadow);
  rr(ctx, ox - 7, oy - 7, PANEL.width + 14, PANEL.height + 14, 18, PALETTE.panelFrame);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(ox, oy, PANEL.width, PANEL.height, 12);
  ctx.clip();
  ctx.translate(ox, oy);
  scene.paint(ctx, (id) => panel === 1 && scene.diffs.some((d) => d.id === id), game.clock);
  panelFinish(ctx);
  // hint glow on both pictures
  if (game.hintId && now < game.hintUntil) {
    const d = scene.diffs.find((v) => v.id === game.hintId);
    const pulse = 30 + Math.sin(now * 7) * 7;
    glow(ctx, d.x, d.y, pulse + 26, 'rgba(110,231,255,0.5)');
    ring(ctx, d.x, d.y, pulse, PALETTE.hint, 4);
  }
  // found markers: ring + check badge, popping in when found
  for (const d of scene.diffs) {
    if (!game.found.has(d.id)) continue;
    const age = now - (game.foundAt.get(d.id) ?? now);
    const pop = age < 0.35 ? 1 + Math.sin((age / 0.35) * Math.PI) * 0.35 : 1;
    const r = Math.max(25, d.r - 2) * pop;
    ring(ctx, d.x, d.y, r, 'rgba(20,83,45,0.85)', 8);
    ring(ctx, d.x, d.y, r, PALETTE.found, 4.5);
    circle(ctx, d.x + r * 0.72, d.y - r * 0.72, 13, PALETTE.found);
    line(ctx, d.x + r * 0.72 - 6, d.y - r * 0.72, d.x + r * 0.72 - 1, d.y - r * 0.72 + 5, PALETTE.foundDark, 3.4);
    line(ctx, d.x + r * 0.72 - 1, d.y - r * 0.72 + 5, d.x + r * 0.72 + 7, d.y - r * 0.72 - 6, PALETTE.foundDark, 3.4);
  }
  // wrong-click X marks
  for (const m of game.wrongMarks) {
    if (m.panel !== panel) continue;
    const a = Math.max(0, 1 - (now - m.at) / 0.9);
    ctx.globalAlpha = a;
    line(ctx, m.x - 13, m.y - 13, m.x + 13, m.y + 13, PALETTE.wrong, 6);
    line(ctx, m.x + 13, m.y - 13, m.x - 13, m.y + 13, PALETTE.wrong, 6);
    ctx.globalAlpha = 1;
  }
  // sparkle particles
  for (const p of game.particles) {
    if (p.panel !== panel) continue;
    const age = now - p.born;
    ctx.globalAlpha = Math.max(0, 1 - age / 0.85);
    circle(ctx, p.x + p.vx * age, p.y + p.vy * age + 90 * age * age, 3.4, p.color ?? PALETTE.gold);
    ctx.globalAlpha = 1;
  }
  // keyboard cursor
  if (game.cursor.visible && game.cursor.panel === panel && game.state === 'play') {
    ctx.setLineDash([8, 6]);
    ring(ctx, game.cursor.x, game.cursor.y, 26, PALETTE.gold, 3.5);
    ctx.setLineDash([]);
    circle(ctx, game.cursor.x, game.cursor.y, 3, PALETTE.gold);
  }
  ctx.restore();
  // panel caption
  const caption = panel === 0 ? 'FIRST LIGHT' : 'THE DOUBLE';
  rr(ctx, ox + 14, oy + 12, 128, 28, 14, 'rgba(13,17,32,0.62)');
  text(ctx, caption, ox + 78, oy + 27, 13, PALETTE.ink, 'center');
  lantern(ctx, ox + PANEL.width - 30, oy + 34, 0.72);
}

function drawLens(ctx, game) {
  if (!game.lens.on || game.state !== 'play') return;
  const { x: ox, y: oy } = panelOrigin(game.lens.panel);
  const cx = ox + game.lens.x;
  const cy = oy + game.lens.y;
  const r = RULES.lensRadius;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.translate(cx, cy);
  ctx.scale(RULES.lensZoom, RULES.lensZoom);
  ctx.translate(-game.lens.x, -game.lens.y);
  const scene = game.scene;
  scene.paint(ctx, (id) => game.lens.panel === 1 && scene.diffs.some((d) => d.id === id), game.clock);
  panelFinish(ctx);
  for (const d of scene.diffs) {
    if (game.found.has(d.id)) ring(ctx, d.x, d.y, Math.max(25, d.r - 2), PALETTE.found, 4);
  }
  ctx.restore();
  ring(ctx, cx, cy, r, PALETTE.gold, 5);
  ring(ctx, cx, cy, r + 5, 'rgba(13,17,32,0.55)', 3);
  line(ctx, cx + r * 0.72, cy + r * 0.72, cx + r * 0.72 + 34, cy + r * 0.72 + 34, '#8a5a36', 13);
  circle(ctx, cx, cy, 3, PALETTE.gold);
}

function overlay(ctx, title, lines, action, celebrate = false) {
  ctx.fillStyle = 'rgba(10,13,26,0.66)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  if (celebrate) {
    const rand = rng(4242);
    const colors = ['#f2c14e', '#57e389', '#ff8fab', '#6ee7ff', '#ffd76a', '#c39bff'];
    for (let i = 0; i < 130; i++) {
      ctx.save();
      ctx.translate(rand() * FIELD.width, rand() * FIELD.height);
      ctx.rotate(rand() * Math.PI);
      ctx.globalAlpha = 0.55 + rand() * 0.45;
      rr(ctx, -5, -2.5, 10, 5, 2, colors[i % colors.length]);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    star(ctx, 420, 250, 1.5);
    star(ctx, 860, 250, 1.5);
    star(ctx, 640, 168, 1.9);
  }
  const h = 258 + lines.length * 30;
  const y = (FIELD.height - h) / 2;
  rr(ctx, 370, y, 540, h, 24, '#1d2440');
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(370, y, 540, h, 24);
  ctx.stroke();
  lantern(ctx, 640, y + 62, 1.05);
  text(ctx, title, 640, y + 122, 38, PALETTE.ink, 'center', FONT, 700);
  lines.forEach((str, i) => text(ctx, str, 640, y + 164 + i * 30, 19, PALETTE.muted, 'center'));
  rr(ctx, 510, y + h - 66, 260, 48, 24, PALETTE.gold);
  text(ctx, action, 640, y + h - 41, 19, '#33270a', 'center');
}

function titleOverlay(ctx, game) {
  ctx.fillStyle = 'rgba(10,13,26,0.62)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  const rand = rng(777);
  for (let i = 0; i < 60; i++) {
    ctx.globalAlpha = 0.3 + rand() * 0.6;
    circle(ctx, rand() * FIELD.width, rand() * FIELD.height, 1.6, '#ffe8c8');
  }
  ctx.globalAlpha = 1;
  rr(ctx, 330, 92, 620, 536, 28, '#1d2440');
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(330, 92, 620, 536, 28);
  ctx.stroke();
  lantern(ctx, 640, 168, 1.3);
  text(ctx, "The Lantern Keeper's Double", 640, 240, 42, PALETTE.ink, 'center', FONT, 700);
  text(ctx, 'Eight picture-book scenes, each hiding 8 differences.', 640, 282, 19, PALETTE.muted, 'center');
  text(ctx, 'Circle them on either picture before the light fades.', 640, 310, 19, PALETTE.muted, 'center');
  text(ctx, 'Streaks pay extra · wrong click −5s · hint −150 · lens magnifies', 640, 346, 16, PALETTE.gold, 'center');
  SCENES.forEach((scene, i) => {
    const x = i % 2 ? 676 : 404;
    const y = 392 + Math.floor(i / 2) * 34;
    circle(ctx, x, y, 13, 'rgba(255,255,255,0.12)');
    text(ctx, String(i + 1), x, y + 1, 14, PALETTE.gold, 'center');
    text(ctx, scene.title, x + 24, y + 1, 17, PALETTE.ink, 'left');
  });
  rr(ctx, 500, 544, 280, 54, 27, PALETTE.gold);
  text(ctx, 'Begin the hunt', 640, 572, 21, '#33270a', 'center');
  text(ctx, `Click or press Enter · D difficulty (${game.difficultyName}) · 1–8 jump scenes`,
    640, 612, 14, PALETTE.muted, 'center');
}

export function draw(ctx, game, now) {
  const bg = ctx.createLinearGradient(0, 0, 0, FIELD.height);
  bg.addColorStop(0, '#1b2242');
  bg.addColorStop(1, PALETTE.backdropEdge);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  speckles(ctx, 5, 150, 0, 0, FIELD.width, FIELD.height, '#cfd8ff', 1.4);

  // header
  lantern(ctx, 44, 50, 0.95);
  text(ctx, "The Lantern Keeper's Double", 78, 38, 31, PALETTE.ink, 'left', FONT, 700);
  text(ctx, `${game.sceneIndex + 1} of ${SCENES.length} · ${game.scene.title} — ${game.scene.subtitle} · ${game.difficultyName}`, 79, 70, 16, PALETTE.muted);
  chip(ctx, 640, 22, 132, 'SCORE', String(game.score), PALETTE.gold);
  chip(ctx, 786, 22, 118, 'STREAK', game.streak > 1 ? `×${game.streak}` : '—');
  const secs = Math.ceil(game.timeLeft);
  const clock = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  chip(ctx, 918, 22, 118, 'TIME LEFT', clock, secs <= 20 && game.state === 'play' ? PALETTE.wrong : PALETTE.ink);
  // remaining counter — the number the whole hunt turns on
  rr(ctx, 1050, 22, 206, 52, 12, PALETTE.gold);
  text(ctx, `${game.remaining} TO FIND`, 1153, 41, 24, '#33270a', 'center', FONT_UI, 800);
  for (let i = 0; i < game.scene.diffs.length; i++) {
    const x = 1086 + i * 19;
    circle(ctx, x, 63, 6.5, i < game.found.size ? '#33270a' : 'rgba(51,39,10,0.3)');
  }
  // time bar
  const frac = Math.max(0, Math.min(1, game.timeLeft / (game.sceneSeconds || game.scene.seconds)));
  rr(ctx, 24, 96, 1232, 8, 4, 'rgba(255,255,255,0.12)');
  rr(ctx, 24, 96, 1232 * frac, 8, 4, frac < 0.16 ? PALETTE.wrong : PALETTE.lantern);

  drawPanel(ctx, game, 0, now);
  drawPanel(ctx, game, 1, now);
  drawLens(ctx, game);

  // footer buttons + scene dots + controls
  for (const b of BUTTONS) {
    const active = (b.id === 'lens' && game.lens.on) || (b.id === 'pause' && game.state === 'paused');
    rr(ctx, b.x, b.y, b.w, b.h, 14, active ? PALETTE.gold : PALETTE.chip);
    ctx.strokeStyle = PALETTE.chipEdge;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.w, b.h, 14);
    ctx.stroke();
    text(ctx, b.label(game), b.x + b.w / 2, b.y + b.h / 2 + 1, 16, active ? '#33270a' : PALETTE.ink, 'center');
  }
  SCENES.forEach((s, i) => {
    const x = SCENE_DOT.x0 + i * SCENE_DOT.step;
    circle(ctx, x, SCENE_DOT.y, SCENE_DOT.r, i === game.sceneIndex ? PALETTE.gold : 'rgba(255,255,255,0.12)');
    text(ctx, String(i + 1), x, SCENE_DOT.y + 1, 16, i === game.sceneIndex ? '#33270a' : PALETTE.muted, 'center');
  });
  text(ctx, 'Click either picture · wrong click −5s', 24, 618, 14, PALETTE.muted);
  text(ctx, 'Arrows + Enter · D difficulty', 1256, 618, 14, PALETTE.muted, 'right');

  // toast message, in the gap below the pictures so it never covers the art
  if (game.message && now < game.messageUntil && game.state === 'play') {
    const w = Math.min(600, 40 + game.message.length * 8.6);
    rr(ctx, 640 - w / 2, 598, w, 40, 20, 'rgba(13,17,32,0.88)');
    ctx.strokeStyle = 'rgba(242,193,78,0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(640 - w / 2, 598, w, 40, 20);
    ctx.stroke();
    text(ctx, game.message, 640, 619, 17, PALETTE.ink, 'center');
  }

  if (game.state === 'title') {
    titleOverlay(ctx, game);
  } else if (game.state === 'paused') {
    overlay(ctx, 'Paused', ['The lantern waits. The clock is stopped.'], 'Resume  (P)');
  } else if (game.state === 'clear') {
    overlay(ctx, `${game.scene.title} cleared!`,
      [`All ${game.scene.diffs.length} differences circled.`,
       `Time bonus +${game.clearBonus} · Score ${game.score}`,
       `Best streak ×${Math.max(1, game.bestStreak)} · ${game.totalFound} of ${SCENES.length * 8} found`,
       `Scene ${game.sceneIndex + 1} of ${SCENES.length} done · ${game.hintsUsed} hint${game.hintsUsed === 1 ? '' : 's'} · ${game.wrongClicks} wrong`],
      `Next: ${SCENES[game.sceneIndex + 1].title}`, true);
  } else if (game.state === 'over') {
    overlay(ctx, 'The light faded…',
      [`${game.remaining} difference${game.remaining === 1 ? '' : 's'} stayed hidden in ${game.scene.title}.`,
       `Score ${game.score} · Best streak ×${Math.max(1, game.bestStreak)}`,
       `${game.totalFound} of ${SCENES.length * 8} found so far`],
      'Try this scene again');
  } else if (game.state === 'win') {
    overlay(ctx, 'Keeper of every light!',
      [`All ${SCENES.length} scenes cleared — ${game.totalFound} differences found.`,
       `Final score ${game.score}`,
       `Best streak ×${Math.max(1, game.runBestStreak)} · ${game.runHints} hint${game.runHints === 1 ? '' : 's'} · ${game.runWrong} wrong clicks`,
       `Pace: ${game.difficultyName}`],
      'Play again', true);
  }
}
