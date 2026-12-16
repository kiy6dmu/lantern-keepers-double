// The six painted scenes. Each paint(ctx, alt) draws one panel; alt(id) is
// true only on the right-hand panel for that planted difference, so the two
// pictures differ in exactly the eight listed places and nowhere else.
// Difference coordinates are panel space and double as click targets.

import {
  sky, circle, ellipse, rr, poly, line, ring, glow, speckles, sun, moon,
  cloud, bird, pine, roundTree, house, lantern, boat, waves, flower,
  mushroom, fish, star, rng,
} from './paint.js';

function harbor(ctx, alt) {
  sky(ctx, [[0, '#7fb2e0'], [0.45, '#f7c98b'], [0.72, '#f9e2ae'], [1, '#f9e2ae']]);
  sun(ctx, 472, 88, 34);
  cloud(ctx, 150, 62, 0.9);
  if (!alt('cloud')) cloud(ctx, 330, 48, 0.62, 'rgba(255,244,224,0.95)');
  cloud(ctx, 520, 150, 0.55, 'rgba(255,244,224,0.8)');
  bird(ctx, 238, 96, 0.9);
  bird(ctx, 282, 76, 0.7);
  if (alt('bird')) bird(ctx, 196, 128, 0.8);
  // distant headland + shore houses
  poly(ctx, [[0, 332], [150, 268], [330, 332]], '#5d7d8c');
  poly(ctx, [[380, 332], [600, 282], [600, 332]], '#6d8a72');
  house(ctx, 452, 332, 74, 62, '#f3e5c3', '#b5533c', [true, !alt('window')]);
  house(ctx, 534, 332, 58, 48, '#e8b4a0', '#7a4a6b', [true, true]);
  roundTree(ctx, 428, 334, 0.72);
  // lighthouse on rocks
  poly(ctx, [[18, 352], [70, 312], [132, 318], [168, 352]], '#4c5a68');
  poly(ctx, [[52, 322], [66, 168], [104, 168], [118, 322]], '#f6ecd2');
  poly(ctx, [[58, 282], [112, 282], [108, 244], [62, 244]], '#e5534b');
  poly(ctx, [[64, 212], [106, 212], [104, 184], [66, 184]], alt('stripe') ? '#2c4a7c' : '#e5534b');
  rr(ctx, 60, 140, 50, 30, 4, '#33415e');
  glow(ctx, 85, 155, 44, 'rgba(255,214,106,0.65)');
  circle(ctx, 85, 155, 11, '#ffd76a');
  poly(ctx, [[54, 142], [116, 142], [85, 112]], '#b5533c');
  rr(ctx, 76, 292, 18, 30, 8, '#4a3220');
  // sea
  const sea = ctx.createLinearGradient(0, 332, 0, 470);
  sea.addColorStop(0, '#3d7ea6');
  sea.addColorStop(1, '#1d4e6e');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 332, 600, 138);
  ellipse(ctx, 472, 368, 66, 7, 'rgba(255,214,106,0.4)');
  ellipse(ctx, 472, 392, 44, 5, 'rgba(255,214,106,0.3)');
  waves(ctx, 41, 344, 458);
  boat(ctx, 268, 386, 1.05, '#8a4b2a', '#f6ecd2', alt('flag') ? '#1abc9c' : '#e5534b');
  boat(ctx, 420, 424, 0.78, '#5d6d9e', alt('sail') ? '#ffb3c8' : '#f6ecd2', '#f2c14e');
  // pier with lanterns
  rr(ctx, 486, 398, 114, 10, 3, '#6b4429');
  for (let i = 0; i < 4; i++) rr(ctx, 496 + i * 30, 404, 7, 34, 2, '#54341e');
  lantern(ctx, 502, 374, 0.8);
  if (!alt('lantern')) lantern(ctx, 556, 374, 0.8);
  // buoy
  poly(ctx, [[150, 430], [178, 430], [170, 452], [158, 452]], alt('buoy') ? '#f2c14e' : '#e5534b');
  rr(ctx, 160, 414, 8, 18, 3, '#33415e');
  circle(ctx, 164, 410, 6, '#ffd76a');
}

function alpine(ctx, alt) {
  sky(ctx, [[0, '#8ec9e8'], [0.6, '#dceef7'], [1, '#f4f9fc']]);
  sun(ctx, 84, 74, 28);
  cloud(ctx, 300, 56, 0.8);
  cloud(ctx, 500, 92, 0.6);
  bird(ctx, 420, 70, 0.8);
  // mountains
  poly(ctx, [[-20, 300], [130, 96], [280, 300]], '#7d93ad');
  poly(ctx, [[96, 146], [130, 96], [166, 148], [146, 136], [130, 154], [114, 134]], '#ffffff');
  poly(ctx, [[180, 300], [360, 70], [540, 300]], '#68809e');
  if (!alt('snowcap')) {
    poly(ctx, [[316, 128], [360, 70], [406, 130], [382, 114], [360, 136], [338, 112]], '#ffffff');
  } else {
    poly(ctx, [[316, 128], [360, 70], [406, 130], [382, 114], [360, 136], [338, 112]], '#8fa5bd');
  }
  poly(ctx, [[420, 300], [540, 140], [640, 300]], '#7d93ad');
  poly(ctx, [[512, 178], [540, 140], [570, 180], [552, 168], [540, 184], [526, 166]], '#ffffff');
  // snow field
  ctx.fillStyle = '#f7fbff';
  ctx.fillRect(0, 296, 600, 174);
  ellipse(ctx, 120, 330, 190, 34, '#e8f2fa');
  ellipse(ctx, 500, 452, 220, 40, '#e8f2fa');
  speckles(ctx, 7, 90, 0, 306, 600, 466, '#cfe3f2', 1.6);
  // cabin
  rr(ctx, 238, 262, 150, 96, 4, '#8a5a36');
  for (let i = 0; i < 4; i++) line(ctx, 238, 284 + i * 20, 388, 284 + i * 20, '#744a2a', 3);
  poly(ctx, [[222, 266], [404, 266], [313, 196]], '#5d3d24');
  poly(ctx, [[222, 266], [404, 266], [313, 196]], 'rgba(255,255,255,0)');
  poly(ctx, [[238, 250], [388, 250], [313, 196]], '#ffffff');
  rr(ctx, 348, 206, 22, 40, 3, '#9e9e9e');
  circle(ctx, 360, 192, 10, 'rgba(255,255,255,0.9)');
  circle(ctx, 372, 172, 13, 'rgba(255,255,255,0.8)');
  if (alt('smoke')) circle(ctx, 388, 148, 16, 'rgba(255,255,255,0.75)');
  rr(ctx, 296, 300, 34, 58, 8, '#4a3220');
  circle(ctx, 322, 330, 3, '#f2c14e');
  if (alt('wreath')) {
    ring(ctx, 313, 322, 11, '#2e7d54', 6);
    circle(ctx, 304, 314, 3.4, '#e5534b');
    circle(ctx, 322, 314, 3.4, '#e5534b');
    circle(ctx, 313, 334, 3.4, '#f2c14e');
  }
  rr(ctx, 254, 286, 26, 26, 3, alt('cabinWindow') ? '#33415e' : '#ffd76a');
  line(ctx, 267, 286, 267, 312, '#4a3220', 2);
  rr(ctx, 346, 286, 26, 26, 3, '#ffd76a');
  line(ctx, 359, 286, 359, 312, '#4a3220', 2);
  lantern(ctx, 313, 282, 0.62);
  // woodpile
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4 - (r === 2 ? 1 : 0); c++) {
      circle(ctx, 410 + c * 17, 348 - r * 15, 8, '#a9713f');
      circle(ctx, 410 + c * 17, 348 - r * 15, 4, '#c98f52');
    }
  }
  // pines
  pine(ctx, 70, 372, 1.15);
  pine(ctx, 140, 396, 0.9);
  pine(ctx, 520, 380, 1.05);
  pine(ctx, 566, 410, 0.8);
  if (alt('pine')) pine(ctx, 196, 420, 0.62);
  // snowman
  circle(ctx, 120, 428, 30, '#ffffff');
  circle(ctx, 120, 382, 21, '#ffffff');
  circle(ctx, 113, 378, 2.6, '#22304a');
  circle(ctx, 127, 378, 2.6, '#22304a');
  poly(ctx, [[120, 384], [140, 388], [120, 390]], '#f28c28');
  rr(ctx, 102, 396, 36, 9, 4, alt('scarf') ? '#2e9e6b' : '#e5534b');
  rr(ctx, 128, 402, 9, 26, 4, alt('scarf') ? '#2e9e6b' : '#e5534b');
  circle(ctx, 120, 420, 3, '#22304a');
  circle(ctx, 120, 436, 3, '#22304a');
  line(ctx, 96, 420, 66, 398, '#6b4429', 4);
  line(ctx, 144, 420, 172, 402, '#6b4429', 4);
  // sled + fence
  rr(ctx, 452, 428, 74, 9, 4, alt('sled') ? '#7a4a9e' : '#c0392b');
  line(ctx, 458, 440, 520, 440, '#8a5a36', 4);
  line(ctx, 466, 437, 466, 440, '#8a5a36', 4);
  line(ctx, 512, 437, 512, 440, '#8a5a36', 4);
  for (let i = 0; i < 5; i++) {
    if (alt('fence') && i === 2) continue;
    rr(ctx, 196 + i * 34, 416, 7, 34, 2, '#8a5a36');
  }
  line(ctx, 192, 428, 344, 428, '#a9713f', 5);
}

function desert(ctx, alt) {
  sky(ctx, [[0, '#f7b267'], [0.5, '#f9d976'], [1, '#fbe8b8']]);
  sun(ctx, 512, 82, 36, '#ffdf6b');
  if (!alt('cloud')) cloud(ctx, 140, 66, 0.7, 'rgba(255,240,214,0.9)');
  bird(ctx, 300, 84, 0.8, '#7a4a2a');
  bird(ctx, 344, 64, 0.62, '#7a4a2a');
  // dunes
  ellipse(ctx, 90, 330, 320, 120, '#eebd7a');
  ellipse(ctx, 540, 310, 300, 110, '#e5aa5e');
  ctx.fillStyle = '#f2cd8a';
  ctx.fillRect(0, 360, 600, 110);
  ellipse(ctx, 300, 470, 380, 90, '#f6d99b');
  speckles(ctx, 19, 120, 0, 300, 600, 466, '#d99e52', 1.8);
  // oasis pond
  ellipse(ctx, 168, 412, 128, 34, '#3fa7c4');
  ellipse(ctx, 168, 406, 104, 26, '#5fc3d9');
  ellipse(ctx, 130, 402, 40, 6, 'rgba(255,255,255,0.5)');
  if (!alt('lily')) {
    ellipse(ctx, 216, 414, 17, 7, '#2e9e6b');
    flower(ctx, 216, 424, 0.7, '#ff8fab');
  }
  ellipse(ctx, 104, 420, 13, 6, '#2e9e6b');
  // palms
  const palm = (x, y, s, coconuts) => {
    ctx.strokeStyle = '#8a5a36';
    ctx.lineWidth = 9 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 14 * s, y - 70 * s, x + 34 * s, y - 118 * s);
    ctx.stroke();
    const tx = x + 34 * s;
    const ty = y - 118 * s;
    ctx.strokeStyle = '#2e9e6b';
    ctx.lineWidth = 6 * s;
    for (const a of [-2.7, -2.1, -1.5, -0.9, -0.3]) {
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(tx + Math.cos(a) * 52 * s, ty + Math.sin(a) * 40 * s - 14 * s,
        tx + Math.cos(a) * 84 * s, ty + Math.sin(a) * 58 * s + 22 * s);
      ctx.stroke();
    }
    for (let i = 0; i < coconuts; i++) circle(ctx, tx - 8 * s + i * 14 * s, ty + 10 * s, 7 * s, '#6b4429');
  };
  palm(84, 404, 1.05, alt('coconut') ? 3 : 2);
  palm(268, 396, 0.82, 2);
  // tent
  poly(ctx, [[356, 404], [452, 292], [548, 404]], '#c96f4a');
  poly(ctx, [[396, 404], [452, 322], [508, 404]], alt('tentStripe') ? '#2c7a8c' : '#e8a13c');
  poly(ctx, [[428, 404], [452, 348], [476, 404]], '#4a2c1c');
  line(ctx, 452, 292, 452, 264, '#6b4429', 4);
  poly(ctx, [[452, 264], [484, 272], [452, 282]], alt('tentFlag') ? '#2e9e6b' : '#e5534b');
  lantern(ctx, 452, 330, 0.66);
  // camel silhouette
  const cx = 120;
  const cy = 318;
  ellipse(ctx, cx, cy, 44, 22, '#b97e46');
  ellipse(ctx, cx - 8, cy - 22, 17, 13, '#b97e46');
  ellipse(ctx, cx + 18, cy - 20, 15, 11, '#a9713f');
  rr(ctx, cx - 16, cy - 34, 30, 13, 4, alt('saddle') ? '#2c7a8c' : '#c0392b');
  ctx.strokeStyle = '#b97e46';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + 38, cy - 8);
  ctx.quadraticCurveTo(cx + 58, cy - 34, cx + 62, cy - 52);
  ctx.stroke();
  ellipse(ctx, cx + 70, cy - 54, 14, 8, '#b97e46', 0.4);
  for (const dx of [-30, -14, 22, 36]) line(ctx, cx + dx, cy + 16, cx + dx - 2, cy + 52, '#a9713f', 7);
  line(ctx, cx - 44, cy - 6, cx - 54, cy + 26, '#a9713f', 5);
  // cactus + pots + rug
  rr(ctx, 548, 352, 20, 76, 10, '#2e9e6b');
  rr(ctx, 524, 374, 14, 34, 7, '#2e9e6b');
  rr(ctx, 524, 398, 30, 13, 6, '#2e9e6b');
  rr(ctx, 576, 382, 14, 30, 7, '#27875a');
  if (alt('cactusFlower')) flower(ctx, 558, 366, 0.9, '#ff5d8f');
  poly(ctx, [[330, 438], [352, 438], [347, 462], [335, 462]], alt('pot') ? '#2c7a8c' : '#b5533c');
  ellipse(ctx, 341, 438, 12, 5, '#8a3b28');
  poly(ctx, [[368, 448], [452, 448], [466, 466], [354, 466]], '#7a4a9e');
  poly(ctx, [[384, 452], [436, 452], [444, 462], [376, 462]], '#f2c14e');
}

function forest(ctx, alt) {
  sky(ctx, [[0, '#173a3a'], [0.55, '#1f5246'], [1, '#2a6b4f']]);
  moon(ctx, 516, 76, 30);
  speckles(ctx, 23, 70, 0, 8, 600, 200, '#d9f2e2', 1.5);
  // far tree silhouettes
  for (const [x, s] of [[40, 1.5], [120, 1.25], [470, 1.4], [556, 1.2]]) pine(ctx, x, 330, s, '#14332c', '#1b4538');
  ctx.fillStyle = '#245c40';
  ctx.fillRect(0, 330, 600, 140);
  ellipse(ctx, 300, 470, 380, 80, '#2c6b4a');
  // stream
  ctx.strokeStyle = '#4fa8c9';
  ctx.lineWidth = 30;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(190, 470);
  ctx.quadraticCurveTo(280, 410, 360, 438);
  ctx.quadraticCurveTo(430, 462, 520, 446);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(230, 452);
  ctx.quadraticCurveTo(300, 416, 368, 436);
  ctx.stroke();
  if (alt('streamFish')) fish(ctx, 420, 448, 0.55, '#ffb347', -1);
  // great mushrooms
  mushroom(ctx, 116, 392, 1.9, alt('bigCap') ? '#7a4a9e' : '#e5534b', 7);
  mushroom(ctx, 486, 398, 1.55, '#e8873c', 6);
  mushroom(ctx, 300, 372, 0.95, '#c94f7c', 5);
  if (!alt('smallShroom')) mushroom(ctx, 196, 430, 0.62, '#e5534b', 4);
  mushroom(ctx, 404, 424, 0.55, '#e8c33c', 3);
  // branch with owl
  line(ctx, 330, 150, 520, 116, '#4a3220', 13);
  line(ctx, 430, 132, 470, 92, '#4a3220', 8);
  ellipse(ctx, 452, 96, 34, 22, '#2e7d54');
  ellipse(ctx, 516, 112, 30, 20, '#35915f');
  const ox = 392;
  const oy = 104;
  ellipse(ctx, ox, oy, 24, 30, '#8a5a36');
  ellipse(ctx, ox, oy + 8, 15, 19, '#e8d0a8');
  circle(ctx, ox - 10, oy - 14, 10, '#f6ecd2');
  circle(ctx, ox + 10, oy - 14, 10, '#f6ecd2');
  if (alt('owlEyes')) {
    line(ctx, ox - 15, oy - 14, ox - 5, oy - 14, '#22304a', 3);
    line(ctx, ox + 5, oy - 14, ox + 15, oy - 14, '#22304a', 3);
  } else {
    circle(ctx, ox - 10, oy - 14, 4.4, '#22304a');
    circle(ctx, ox + 10, oy - 14, 4.4, '#22304a');
  }
  poly(ctx, [[ox - 5, oy - 4], [ox + 5, oy - 4], [ox, oy + 4]], '#f28c28');
  poly(ctx, [[ox - 22, oy - 26], [ox - 12, oy - 38], [ox - 6, oy - 24]], '#744a2a');
  poly(ctx, [[ox + 22, oy - 26], [ox + 12, oy - 38], [ox + 6, oy - 24]], '#744a2a');
  lantern(ctx, 330, 196, 0.9, '#ffb347', !alt('lanternOut'));
  // flowers, snail, fireflies
  flower(ctx, 70, 452, 1.1, '#ff8fab');
  flower(ctx, 150, 462, 0.9, alt('flower') ? '#6ee7ff' : '#ffd76a');
  flower(ctx, 540, 456, 1.05, '#c39bff');
  flower(ctx, 566, 436, 0.8, '#ff8fab');
  const sx = 248;
  const sy = 452;
  ellipse(ctx, sx + 16, sy, 30, 10, '#a8c686');
  circle(ctx, sx, sy - 14, 19, alt('snail') ? '#2c7a8c' : '#e8873c');
  ring(ctx, sx, sy - 14, 11, 'rgba(74,44,28,0.55)', 3);
  ring(ctx, sx, sy - 14, 5, 'rgba(74,44,28,0.55)', 2.5);
  line(ctx, sx + 38, sy - 6, sx + 48, sy - 24, '#a8c686', 4);
  circle(ctx, sx + 49, sy - 26, 4, '#22304a');
  const rand = rng(97);
  for (let i = 0; i < 26; i++) {
    const x = 30 + rand() * 540;
    const y = 180 + rand() * 220;
    glow(ctx, x, y, 11, 'rgba(255,230,130,0.5)');
    circle(ctx, x, y, 2.2, '#ffe89a');
  }
  if (alt('fireflies')) {
    for (const [x, y] of [[210, 250], [238, 228], [262, 256]]) {
      glow(ctx, x, y, 15, 'rgba(255,230,130,0.65)');
      circle(ctx, x, y, 3, '#ffe89a');
    }
  }
}

function rooftop(ctx, alt) {
  sky(ctx, [[0, '#3b3f6e'], [0.55, '#c96f6a'], [0.8, '#f2a65a'], [1, '#f2a65a']]);
  sun(ctx, 96, 300, 40, '#ffb347', 'rgba(255,150,80,0.55)');
  cloud(ctx, 330, 70, 0.7, 'rgba(255,214,190,0.85)');
  cloud(ctx, 520, 120, 0.55, 'rgba(255,214,190,0.7)');
  // skyline
  const towers = [[0, 210, 70], [76, 160, 62], [420, 180, 66], [492, 140, 58], [552, 196, 60]];
  for (const [x, top, w] of towers) {
    ctx.fillStyle = '#2c3054';
    ctx.fillRect(x, top, w, 340 - top);
    const rand = rng(x * 3 + 11);
    for (let wy = top + 16; wy < 326; wy += 24) {
      for (let wx = x + 9; wx < x + w - 12; wx += 20) {
        if (rand() > 0.45) rr(ctx, wx, wy, 10, 13, 2, '#ffd76a');
      }
    }
  }
  // water tower
  line(ctx, 226, 330, 246, 238, '#4a3220', 7);
  line(ctx, 300, 330, 282, 238, '#4a3220', 7);
  line(ctx, 232, 292, 294, 292, '#4a3220', 5);
  rr(ctx, 222, 168, 84, 76, 10, '#8a5a36');
  for (let i = 0; i < 3; i++) line(ctx, 222, 188 + i * 20, 306, 188 + i * 20, '#744a2a', 3);
  poly(ctx, [[214, 172], [314, 172], [264, 126]], '#5d3d24');
  circle(ctx, 264, 206, 13, alt('towerWindow') ? '#33415e' : '#ffd76a');
  ring(ctx, 264, 206, 13, '#4a3220', 3);
  // roof floor
  ctx.fillStyle = '#4c4258';
  ctx.fillRect(0, 336, 600, 134);
  for (let i = 0; i < 8; i++) line(ctx, i * 84, 336, i * 84 - 30, 470, 'rgba(0,0,0,0.18)', 3);
  rr(ctx, 0, 330, 600, 12, 3, '#6b5d7a');
  // greenhouse
  rr(ctx, 392, 252, 128, 84, 6, 'rgba(160,220,230,0.35)');
  poly(ctx, [[386, 256], [526, 256], [456, 206]], 'rgba(160,220,230,0.45)');
  line(ctx, 456, 206, 456, 336, '#d9f2f7', 4);
  line(ctx, 392, 294, 520, 294, '#d9f2f7', 3);
  roundTree(ctx, 430, 334, 0.62, '#2e7d54', '#3f9e63');
  flower(ctx, 486, 336, 1.0, alt('greenFlower') ? '#ff5d8f' : '#ffd76a');
  // planters with tomatoes
  rr(ctx, 36, 392, 150, 44, 6, '#7a4a2e');
  for (let i = 0; i < 5; i++) {
    const x = 58 + i * 28;
    line(ctx, x, 394, x, 356, '#2e7d54', 4);
    ellipse(ctx, x - 9, 366, 13, 8, '#35915f', -0.6);
    ellipse(ctx, x + 9, 358, 13, 8, '#2e7d54', 0.6);
    circle(ctx, x + 4, 380, 8, '#e5534b');
  }
  if (alt('tomato')) circle(ctx, 140, 362, 8, '#e5534b');
  // laundry line
  line(ctx, 120, 168, 392, 150, '#e8dcc0', 2.5);
  const shirt = (x, y, color) => {
    poly(ctx, [[x, y], [x + 34, y], [x + 44, y + 16], [x + 34, y + 22], [x + 34, y + 48], [x, y + 48], [x, y + 22], [x - 10, y + 16]], color);
  };
  shirt(150, 164, '#f6ecd2');
  shirt(216, 160, alt('shirt') ? '#2e9e6b' : '#e5534b');
  shirt(282, 156, '#6ab0e0');
  // string lights
  ctx.strokeStyle = 'rgba(40,30,20,0.8)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(16, 120);
  ctx.quadraticCurveTo(300, 196, 584, 108);
  ctx.stroke();
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const x = 16 + t * 568;
    const y = (1 - t) * (1 - t) * 120 + 2 * (1 - t) * t * 196 + t * t * 108;
    const lit = !(alt('bulb') && i === 5);
    if (lit) glow(ctx, x, y + 12, 17, 'rgba(255,190,90,0.55)');
    circle(ctx, x, y + 12, 6, lit ? '#ffd76a' : '#6b6f82');
  }
  // cat on the ledge + pigeons
  const cx = 330;
  const cy = 408;
  ellipse(ctx, cx, cy, 34, 20, '#3a3f52');
  circle(ctx, cx + 34, cy - 16, 16, '#3a3f52');
  poly(ctx, [[cx + 24, cy - 28], [cx + 28, cy - 42], [cx + 34, cy - 28]], '#3a3f52');
  poly(ctx, [[cx + 38, cy - 28], [cx + 46, cy - 40], [cx + 48, cy - 26]], '#3a3f52');
  circle(ctx, cx + 40, cy - 18, 2.6, '#ffd76a');
  ctx.strokeStyle = '#3a3f52';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 32, cy + 4);
  ctx.quadraticCurveTo(cx - 58, cy - 6, cx - 52, alt('catTail') ? cy - 44 : cy - 26);
  ctx.stroke();
  const pigeon = (x, y) => {
    ellipse(ctx, x, y, 17, 12, '#8b93ad');
    circle(ctx, x + 15, y - 10, 8, '#6d7694');
    poly(ctx, [[x + 22, y - 10], [x + 30, y - 7], [x + 22, y - 4]], '#f28c28');
    poly(ctx, [[x - 15, y], [x - 30, y - 8], [x - 28, y + 6]], '#6d7694');
    circle(ctx, x + 17, y - 12, 2, '#22304a');
  };
  pigeon(536, 402);
  if (alt('pigeon')) pigeon(492, 424);
  if (alt('kite')) {
    poly(ctx, [[500, 52], [528, 84], [500, 122], [472, 84]], '#e5534b');
    poly(ctx, [[500, 52], [528, 84], [500, 84]], '#f2c14e');
    line(ctx, 500, 122, 486, 168, '#e8dcc0', 2);
  }
}

function coral(ctx, alt) {
  sky(ctx, [[0, '#2a9db8'], [0.6, '#17708f'], [1, '#0d4e6e']]);
  // light rays
  ctx.fillStyle = 'rgba(255,246,200,0.13)';
  for (const x of [70, 210, 360, 500]) poly(ctx, [[x, 0], [x + 46, 0], [x + 110, 470], [x + 30, 470]], 'rgba(255,246,200,0.10)');
  speckles(ctx, 53, 90, 0, 10, 600, 440, '#cdeef7', 1.7);
  // sand
  ellipse(ctx, 300, 500, 420, 90, '#e8d29a');
  speckles(ctx, 61, 70, 0, 414, 600, 466, '#c9a86a', 1.8);
  // rocks + coral
  ellipse(ctx, 84, 428, 86, 40, '#5d7d8c');
  ellipse(ctx, 524, 434, 92, 38, '#52707f');
  const coralBranch = (x, y, s, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 11 * s;
    ctx.lineCap = 'round';
    for (const [dx, dy] of [[0, -64], [-30, -44], [30, -48], [-16, -78], [18, -84]]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + dx * s * 0.4, y + dy * s * 0.6, x + dx * s, y + dy * s);
      ctx.stroke();
      circle(ctx, x + dx * s, y + dy * s, 7 * s, color);
    }
  };
  coralBranch(76, 438, 1.05, '#ff7e67');
  coralBranch(528, 442, 0.95, alt('coral') ? '#c39bff' : '#ff9e57');
  coralBranch(196, 452, 0.62, '#ff8fab');
  // seaweed
  const weed = (x, h, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, 462);
    ctx.bezierCurveTo(x - 16, 462 - h * 0.35, x + 16, 462 - h * 0.65, x - 6, 462 - h);
    ctx.stroke();
  };
  weed(150, alt('seaweed') ? 150 : 104, '#2e9e6b');
  weed(176, 84, '#27875a');
  weed(452, 118, '#2e9e6b');
  weed(478, 76, '#35915f');
  // turtle
  const tx = 330;
  const ty = 168;
  ellipse(ctx, tx - 58, ty + 26, 26, 12, '#5da271', 0.7);
  ellipse(ctx, tx + 56, ty + 28, 26, 12, '#5da271', -0.7);
  ellipse(ctx, tx, ty, 72, 48, '#3f8f5f');
  ellipse(ctx, tx, ty - 6, 56, 36, '#57b368');
  for (const [dx, dy, r] of [[-28, -16, 13], [4, -24, 15], [32, -10, 12], [-8, 6, 14], [26, 14, 10]]) {
    circle(ctx, tx + dx, ty + dy, r, alt('turtleSpot') && dx === 4 ? '#f2c14e' : '#2e7d54');
  }
  circle(ctx, tx + 84, ty - 12, 19, '#5da271');
  circle(ctx, tx + 90, ty - 17, 3.4, '#17304a');
  ctx.strokeStyle = '#2e7d54';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(tx + 92, ty - 6, 7, 0.2, 1.6);
  ctx.stroke();
  // fish school
  fish(ctx, 110, 120, 0.95, '#ffb347');
  fish(ctx, 176, 92, 0.75, '#ff8fab');
  fish(ctx, 150, 168, 0.7, alt('fish') ? '#6ee7ff' : '#ffd76a');
  fish(ctx, 500, 110, 0.85, '#ff7e67', -1);
  fish(ctx, 452, 158, 0.65, '#c39bff', -1);
  // treasure chest
  rr(ctx, 258, 396, 96, 52, 6, '#7a4a2e');
  ctx.fillStyle = '#8a5a36';
  ctx.beginPath();
  ctx.arc(306, 398, 48, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  rr(ctx, 258, 420, 96, 8, 3, '#5d3d24');
  rr(ctx, 296, 404, 20, 26, 4, '#f2c14e');
  circle(ctx, 306, 416, 5, '#8a6a1c');
  for (const [x, y] of [[268, 392], [288, 384], [330, 386], [346, 394]]) circle(ctx, x, y, 8, '#ffd76a');
  if (!alt('gem')) poly(ctx, [[306, 366], [320, 382], [306, 396], [292, 382]], '#e5534b');
  // starfish, anchor, bubbles
  if (!alt('starfish')) star(ctx, 120, 442, 1.5, '#ff9e57');
  star(ctx, 420, 446, 1.15, '#ff8fab');
  ctx.strokeStyle = '#44546b';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(552, 300);
  ctx.lineTo(552, 386);
  ctx.stroke();
  line(ctx, 526, 322, 578, 322, '#44546b', 7);
  ctx.beginPath();
  ctx.arc(552, 362, 34, 0.25, Math.PI - 0.25);
  ctx.stroke();
  ring(ctx, 552, 290, 11, '#44546b', 6);
  const bubbles = [[238, 300, 7], [256, 262, 5], [244, 224, 9], [470, 250, 6], [486, 212, 8]];
  for (const [x, y, r] of bubbles) {
    ring(ctx, x, y, r, 'rgba(220,245,255,0.8)', 2.4);
    circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,0.85)');
  }
  if (alt('shell')) {
    ctx.fillStyle = '#ffb3c8';
    ctx.beginPath();
    ctx.arc(382, 450, 17, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    for (const dx of [-11, -4, 4, 11]) line(ctx, 382, 450, 382 + dx, 436, '#e887a8', 2.6);
  }
  if (alt('bubbles')) {
    ring(ctx, 268, 188, 6, 'rgba(220,245,255,0.8)', 2.4);
    ring(ctx, 282, 152, 4.5, 'rgba(220,245,255,0.8)', 2.2);
  }
}

export const SCENES = [
  {
    id: 'harbor', title: 'Harbor Dawn', subtitle: 'The keeper lights the last lantern',
    seconds: 150, paint: harbor,
    diffs: [
      { id: 'flag', x: 280, y: 306, r: 30, label: 'the sailboat flag changed colour' },
      { id: 'bird', x: 196, y: 128, r: 30, label: 'an extra gull appeared' },
      { id: 'stripe', x: 85, y: 198, r: 32, label: 'a lighthouse stripe turned navy' },
      { id: 'window', x: 498, y: 292, r: 30, label: 'a cottage window went dark' },
      { id: 'lantern', x: 556, y: 374, r: 32, label: 'a pier lantern is missing' },
      { id: 'sail', x: 440, y: 392, r: 36, label: 'the small sail turned pink' },
      { id: 'cloud', x: 330, y: 48, r: 40, label: 'a small cloud vanished' },
      { id: 'buoy', x: 164, y: 434, r: 30, label: 'the buoy turned yellow' },
    ],
  },
  {
    id: 'alpine', title: 'Alpine Cabin', subtitle: 'Snow, smoke and a patient snowman',
    seconds: 140, paint: alpine,
    diffs: [
      { id: 'snowcap', x: 360, y: 104, r: 40, label: 'the high peak lost its snowcap' },
      { id: 'smoke', x: 388, y: 148, r: 30, label: 'an extra smoke puff rose' },
      { id: 'cabinWindow', x: 267, y: 299, r: 28, label: 'a cabin window went dark' },
      { id: 'pine', x: 196, y: 384, r: 36, label: 'a young pine sprouted' },
      { id: 'scarf', x: 120, y: 404, r: 34, label: "the snowman's scarf turned green" },
      { id: 'sled', x: 489, y: 432, r: 38, label: 'the sled turned purple' },
      { id: 'fence', x: 267, y: 430, r: 30, label: 'a fence post is missing' },
      { id: 'wreath', x: 313, y: 322, r: 28, label: 'a wreath appeared on the cabin door' },
    ],
  },
  {
    id: 'desert', title: 'Desert Oasis', subtitle: 'Shade, water and one camel',
    seconds: 135, paint: desert,
    diffs: [
      { id: 'cloud', x: 140, y: 66, r: 42, label: 'a cloud drifted away' },
      { id: 'lily', x: 216, y: 410, r: 32, label: 'the water lily is missing' },
      { id: 'coconut', x: 126, y: 292, r: 32, label: 'an extra coconut ripened' },
      { id: 'tentStripe', x: 452, y: 362, r: 40, label: 'the tent stripe turned teal' },
      { id: 'tentFlag', x: 468, y: 272, r: 28, label: 'the tent flag turned green' },
      { id: 'saddle', x: 127, y: 290, r: 32, label: "the camel's saddle turned teal" },
      { id: 'cactusFlower', x: 558, y: 350, r: 30, label: 'the cactus bloomed' },
      { id: 'pot', x: 341, y: 448, r: 28, label: 'the clay pot turned teal' },
    ],
  },
  {
    id: 'forest', title: 'Mushroom Forest', subtitle: 'Fireflies under a crescent moon',
    seconds: 130, paint: forest,
    diffs: [
      { id: 'bigCap', x: 116, y: 344, r: 44, label: 'the great mushroom turned purple' },
      { id: 'smallShroom', x: 196, y: 408, r: 32, label: 'a small mushroom is missing' },
      { id: 'owlEyes', x: 392, y: 92, r: 32, label: 'the owl closed its eyes' },
      { id: 'lanternOut', x: 330, y: 196, r: 34, label: 'the hanging lantern went out' },
      { id: 'flower', x: 150, y: 442, r: 30, label: 'a flower turned blue' },
      { id: 'snail', x: 248, y: 438, r: 34, label: "the snail's shell turned teal" },
      { id: 'streamFish', x: 420, y: 448, r: 32, label: 'a fish surfaced in the stream' },
      { id: 'fireflies', x: 236, y: 242, r: 38, label: 'three fireflies gathered' },
    ],
  },
  {
    id: 'rooftop', title: 'Rooftop Garden', subtitle: 'Dusk over the city garden',
    seconds: 125, paint: rooftop,
    diffs: [
      { id: 'towerWindow', x: 264, y: 206, r: 30, label: 'the tower window went dark' },
      { id: 'greenFlower', x: 486, y: 316, r: 30, label: 'the greenhouse flower turned pink' },
      { id: 'tomato', x: 140, y: 362, r: 28, label: 'an extra tomato ripened' },
      { id: 'shirt', x: 233, y: 182, r: 36, label: 'a shirt on the line turned green' },
      { id: 'bulb', x: 300, y: 170, r: 30, label: 'a string-light bulb went out' },
      { id: 'catTail', x: 278, y: 380, r: 34, label: "the cat's tail curled higher" },
      { id: 'pigeon', x: 492, y: 418, r: 34, label: 'a second pigeon landed' },
      { id: 'kite', x: 500, y: 86, r: 38, label: 'a kite appeared' },
    ],
  },
  {
    id: 'coral', title: 'Coral Cove', subtitle: 'A turtle guards the treasure',
    seconds: 120, paint: coral,
    diffs: [
      { id: 'coral', x: 528, y: 392, r: 42, label: 'the coral turned violet' },
      { id: 'seaweed', x: 146, y: 338, r: 36, label: 'the seaweed grew taller' },
      { id: 'turtleSpot', x: 334, y: 138, r: 34, label: "a spot on the turtle's shell turned gold" },
      { id: 'fish', x: 150, y: 168, r: 34, label: 'a fish turned blue' },
      { id: 'gem', x: 306, y: 380, r: 30, label: 'the ruby is missing' },
      { id: 'starfish', x: 120, y: 442, r: 32, label: 'a starfish wandered off' },
      { id: 'bubbles', x: 274, y: 170, r: 34, label: 'two extra bubbles rose' },
      { id: 'shell', x: 382, y: 442, r: 30, label: 'a pink shell washed in' },
    ],
  },
];
