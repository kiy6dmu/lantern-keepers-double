// Small canvas painting helpers and the reusable picture-book elements every
// scene is built from. All coordinates are panel space (600x470). A seeded
// random generator keeps speckles, stars and waves identical on both panels,
// so the only differences are the eight planted ones.

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(ctx, stops, w = 600, h = 470) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function rr(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function ring(ctx, x, y, r, color, width = 4) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function speckles(ctx, seed, count, x0, y0, x1, y1, color, maxR = 2.2) {
  const rand = rng(seed);
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const x = x0 + rand() * (x1 - x0);
    const y = y0 + rand() * (y1 - y0);
    ctx.globalAlpha = 0.25 + rand() * 0.75;
    ctx.beginPath();
    ctx.arc(x, y, 0.6 + rand() * maxR, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function sun(ctx, x, y, r, color = '#ffd76a', halo = 'rgba(255,190,80,0.55)') {
  glow(ctx, x, y, r * 3.1, halo);
  circle(ctx, x, y, r, color);
  circle(ctx, x - r * 0.25, y - r * 0.25, r * 0.72, '#ffe89a');
}

export function moon(ctx, x, y, r, color = '#f6ecd2') {
  glow(ctx, x, y, r * 2.6, 'rgba(220,225,255,0.35)');
  circle(ctx, x, y, r, color);
  circle(ctx, x + r * 0.5, y - r * 0.3, r * 0.85, '#1b4442');
  circle(ctx, x - r * 0.3, y + r * 0.25, r * 0.14, '#e3d5ae');
  circle(ctx, x - r * 0.05, y - r * 0.45, r * 0.1, '#e3d5ae');
}

export function cloud(ctx, x, y, s, color = 'rgba(255,255,255,0.92)') {
  ellipse(ctx, x, y, 46 * s, 17 * s, color);
  ellipse(ctx, x - 30 * s, y + 5 * s, 30 * s, 13 * s, color);
  ellipse(ctx, x + 32 * s, y + 5 * s, 32 * s, 14 * s, color);
  ellipse(ctx, x + 2 * s, y - 12 * s, 30 * s, 16 * s, color);
}

export function bird(ctx, x, y, s, color = '#2c3550') {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 11 * s, y, 11 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function pine(ctx, x, y, s, dark = '#1e4d3a', light = '#2e7d54') {
  rr(ctx, x - 4 * s, y - 16 * s, 8 * s, 18 * s, 2, '#5b3a24');
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 11) * s;
    const top = y - (96 - i * 26) * s;
    poly(ctx, [[x - w / 2, top + 34 * s], [x + w / 2, top + 34 * s], [x, top]], i % 2 ? light : dark);
  }
}

export function roundTree(ctx, x, y, s, leaf = '#3f8f4f', leaf2 = '#57b368') {
  rr(ctx, x - 5 * s, y - 44 * s, 10 * s, 46 * s, 3, '#6b4429');
  circle(ctx, x, y - 74 * s, 38 * s, leaf);
  circle(ctx, x - 30 * s, y - 54 * s, 26 * s, leaf2);
  circle(ctx, x + 30 * s, y - 54 * s, 26 * s, leaf);
  circle(ctx, x - 12 * s, y - 88 * s, 10 * s, 'rgba(255,255,255,0.18)');
}

export function house(ctx, x, y, w, h, wall, roof, litWindows = [true, true]) {
  rr(ctx, x, y - h, w, h, 3, wall);
  poly(ctx, [[x - 8, y - h], [x + w + 8, y - h], [x + w / 2, y - h - h * 0.52]], roof);
  rr(ctx, x + w / 2 - 9, y - 34, 18, 34, 7, '#4a3220');
  circle(ctx, x + w / 2 + 4, y - 17, 2.4, '#f2c14e');
  const wins = [[x + 12, y - h + 16], [x + w - 30, y - h + 16]];
  wins.forEach(([wx, wy], i) => {
    rr(ctx, wx, wy, 18, 22, 3, litWindows[i] ? '#ffd76a' : '#33415e');
    line(ctx, wx + 9, wy, wx + 9, wy + 22, '#4a3220', 2);
    line(ctx, wx, wy + 11, wx + 18, wy + 11, '#4a3220', 2);
  });
}

export function lantern(ctx, x, y, s, color = '#ffb347', lit = true) {
  line(ctx, x, y - 26 * s, x, y - 14 * s, '#2c2118', 2.5 * s);
  if (lit) glow(ctx, x, y, 34 * s, 'rgba(255,170,70,0.5)');
  ellipse(ctx, x, y, 13 * s, 16 * s, lit ? color : '#8a7a63');
  ellipse(ctx, x, y, 7 * s, 16 * s, lit ? '#ffd76a' : '#77694f');
  rr(ctx, x - 8 * s, y - 18 * s, 16 * s, 5 * s, 2, '#7a2e2e');
  rr(ctx, x - 8 * s, y + 13 * s, 16 * s, 5 * s, 2, '#7a2e2e');
  line(ctx, x, y + 18 * s, x, y + 28 * s, '#c0392b', 2.5 * s);
}

export function boat(ctx, x, y, s, hull = '#8a4b2a', sail = '#f6ecd2', flag = '#e5534b') {
  line(ctx, x, y - 74 * s, x, y - 8 * s, '#4a3220', 4 * s);
  poly(ctx, [[x + 4 * s, y - 70 * s], [x + 4 * s, y - 14 * s], [x + 44 * s, y - 14 * s]], sail);
  poly(ctx, [[x - 4 * s, y - 62 * s], [x - 4 * s, y - 14 * s], [x - 34 * s, y - 14 * s]], sail === '#f6ecd2' ? '#e8d9b0' : sail);
  poly(ctx, [[x, y - 76 * s], [x + 24 * s, y - 69 * s], [x, y - 62 * s]], flag);
  poly(ctx, [[x - 52 * s, y - 10 * s], [x + 56 * s, y - 10 * s], [x + 38 * s, y + 14 * s], [x - 34 * s, y + 14 * s]], hull);
  rr(ctx, x - 52 * s, y - 14 * s, 108 * s, 7 * s, 3, '#6b3a20');
}

export function waves(ctx, seed, y0, y1, color = 'rgba(255,255,255,0.35)') {
  const rand = rng(seed);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = 14 + rand() * 560;
    const y = y0 + rand() * (y1 - y0);
    const w = 14 + rand() * 30;
    ctx.globalAlpha = 0.3 + rand() * 0.7;
    ctx.beginPath();
    ctx.arc(x, y, w / 2, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

export function flower(ctx, x, y, s, petal = '#ff8fab', center = '#ffd76a') {
  line(ctx, x, y, x, y - 16 * s, '#2e7d54', 2.5 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 7 * s, y - 20 * s + Math.sin(a) * 7 * s, 6 * s, petal);
  }
  circle(ctx, x, y - 20 * s, 4.5 * s, center);
}

export function mushroom(ctx, x, y, s, cap = '#e5534b', spots = 5) {
  poly(ctx, [[x - 9 * s, y], [x + 9 * s, y], [x + 6 * s, y - 30 * s], [x - 6 * s, y - 30 * s]], '#f3e5c3');
  ctx.fillStyle = cap;
  ctx.beginPath();
  ctx.arc(x, y - 28 * s, 30 * s, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  const rand = rng(Math.round(x * 7 + y));
  for (let i = 0; i < spots; i++) {
    circle(ctx, x - 20 * s + rand() * 40 * s, y - 34 * s - rand() * 16 * s, (2.6 + rand() * 2.4) * s, 'rgba(255,246,220,0.9)');
  }
}

export function fish(ctx, x, y, s, color = '#ffb347', flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  ellipse(ctx, 0, 0, 26, 13, color);
  poly(ctx, [[-24, 0], [-42, -14], [-42, 14]], color);
  circle(ctx, 14, -3, 3.4, '#17304a');
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(2, 0, 10, -1.1, 1.1);
  ctx.stroke();
  ctx.restore();
}

export function star(ctx, x, y, s, color = '#ffe89a') {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 4 * s : 10 * s;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}
