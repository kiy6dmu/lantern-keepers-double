// Boot, input and the frame loop. Mouse clicks either panel; the arrow keys
// move a gold ring and Enter picks; H hints, L toggles the lens, P pauses,
// M mutes, D cycles difficulty, 1-9 and 0 jump between the ten scenes.
// ?shot=<name> stages a screenshot scene.

import { FIELD, PANEL } from './config.js';
import { Game } from './game.js';
import { draw, BUTTONS, SCENE_DOT } from './render.js';
import { play, setMuted, isMuted } from './audio.js';
import { stageShot } from './shots.js';
import { SCENES } from './scenes.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');

const game = new Game((sound, announce) => {
  play(sound);
  if (announce) status.textContent = announce;
});

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot, game);

function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
}
window.addEventListener('resize', resize);
resize();

function toStage(event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / FIELD.width, rect.height / FIELD.height);
  const ox = rect.left + (rect.width - FIELD.width * scale) / 2;
  const oy = rect.top + (rect.height - FIELD.height * scale) / 2;
  return { x: (event.clientX - ox) / scale, y: (event.clientY - oy) / scale };
}

function panelAt(x, y) {
  if (y < PANEL.top || y > PANEL.top + PANEL.height) return null;
  if (x >= PANEL.leftX && x <= PANEL.leftX + PANEL.width) {
    return { panel: 0, x: x - PANEL.leftX, y: y - PANEL.top };
  }
  if (x >= PANEL.rightX && x <= PANEL.rightX + PANEL.width) {
    return { panel: 1, x: x - PANEL.rightX, y: y - PANEL.top };
  }
  return null;
}

canvas.addEventListener('pointermove', (event) => {
  const p = toStage(event);
  const hit = panelAt(p.x, p.y);
  if (hit) {
    game.lens.panel = hit.panel;
    game.lens.x = hit.x;
    game.lens.y = hit.y;
    game.cursor.visible = false;
  }
});

canvas.addEventListener('pointerdown', (event) => {
  const p = toStage(event);
  if (game.state !== 'play' && game.state !== 'paused') {
    game.pick(0, 0, 0);
    return;
  }
  for (const b of BUTTONS) {
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      pressButton(b.id);
      return;
    }
  }
  for (let i = 0; i < SCENES.length; i++) {
    if (Math.hypot(p.x - (SCENE_DOT.x0 + i * SCENE_DOT.step), p.y - SCENE_DOT.y) <= SCENE_DOT.r + 3) {
      game.startScene(i);
      play('click');
      return;
    }
  }
  const hit = panelAt(p.x, p.y);
  if (hit && game.state === 'play') game.pick(hit.panel, hit.x, hit.y);
});

function pressButton(id) {
  if (id === 'hint') game.hint();
  else if (id === 'lens') { game.lens.on = !game.lens.on; play('click'); }
  else if (id === 'pause') { game.togglePause(); play('click'); }
  else if (id === 'restart') { game.restartScene(); play('click'); }
  else if (id === 'mute') { setMuted(!isMuted()); if (!isMuted()) play('click'); }
}

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 42 : 16;
  if (key.startsWith('arrow')) {
    event.preventDefault();
    game.cursor.visible = true;
    if (key === 'arrowleft') game.cursor.x -= step;
    if (key === 'arrowright') game.cursor.x += step;
    if (key === 'arrowup') game.cursor.y -= step;
    if (key === 'arrowdown') game.cursor.y += step;
    if (game.cursor.x < 0 && game.cursor.panel === 1) { game.cursor.panel = 0; game.cursor.x += PANEL.width; }
    if (game.cursor.x > PANEL.width && game.cursor.panel === 0) { game.cursor.panel = 1; game.cursor.x -= PANEL.width; }
    game.cursor.x = Math.max(0, Math.min(PANEL.width, game.cursor.x));
    game.cursor.y = Math.max(0, Math.min(PANEL.height, game.cursor.y));
    game.lens.panel = game.cursor.panel;
    game.lens.x = game.cursor.x;
    game.lens.y = game.cursor.y;
  } else if (key === 'enter' || key === ' ') {
    event.preventDefault();
    if (game.state === 'paused') game.togglePause();
    else game.pick(game.cursor.panel, game.cursor.x, game.cursor.y);
  } else if (key === 'tab') {
    event.preventDefault();
    game.cursor.visible = true;
    game.cursor.panel = 1 - game.cursor.panel;
  } else if (key === 'h') game.hint();
  else if (key === 'l') pressButton('lens');
  else if (key === 'p' || key === 'escape') pressButton('pause');
  else if (key === 'm') pressButton('mute');
  else if (key === 'd') game.cycleDifficulty();
  else if (/^[0-9]$/.test(key)) game.startScene(key === '0' ? 9 : Number(key) - 1);
});

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.1, (nowMs - last) / 1000);
  last = nowMs;
  if (!shot) game.tick(dt);
  const scale = Math.min(canvas.width / FIELD.width, canvas.height / FIELD.height);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0d1120';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale,
    (canvas.width - FIELD.width * scale) / 2,
    (canvas.height - FIELD.height * scale) / 2);
  draw(ctx, game, nowMs / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
