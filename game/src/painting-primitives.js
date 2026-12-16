// Shared illustration language for every room: deterministic grain, brass,
// glass, foliage, wood and small props. Both panels call exactly the same
// functions, so only the twelve declared variants can ever drift apart.

export const SCENE_W = 920;
export const SCENE_H = 800;

export const INK = '#17202e';
export const BRASS = '#c9973f';
export const BRASS_LIGHT = '#f0cf7a';
export const CREAM = '#f4e3bb';
export const TEAL = '#1f6f6a';
export const CORAL = '#e26d5a';
export const PLUM = '#4a315f';

export function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export function verticalGradient(ctx, y0, y1, stops) {
  const gradient = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) gradient.addColorStop(at, color);
  return gradient;
}

export function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function fillRounded(ctx, x, y, w, h, r, color) {
  roundedRect(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function curve(ctx, points, color, width = 2) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  ctx.bezierCurveTo(...points[1], ...points[2], ...points[3]);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function polygon(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function softGlow(ctx, x, y, r, color, alpha = 0.55) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = gradient;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
}

export function paperGrain(ctx, seed, count = 850) {
  const random = seededRandom(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = random() * SCENE_W;
    const y = random() * SCENE_H;
    ctx.globalAlpha = 0.025 + random() * 0.06;
    ctx.fillStyle = random() > 0.5 ? '#fff3cf' : '#0c1420';
    ctx.fillRect(x, y, 1 + random() * 2, 1);
  }
  ctx.restore();
}

export function starField(ctx, seed, bottom = 430, count = 150) {
  const random = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = random() * SCENE_W;
    const y = random() * bottom;
    const r = 0.7 + random() * 1.8;
    ctx.save();
    ctx.globalAlpha = 0.35 + random() * 0.65;
    circle(ctx, x, y, r, random() > 0.82 ? '#ffe1a0' : '#d9ecff');
    if (random() > 0.9) {
      line(ctx, x - 6, y, x + 6, y, 'rgba(220,238,255,.55)', 1);
      line(ctx, x, y - 6, x, y + 6, 'rgba(220,238,255,.55)', 1);
    }
    ctx.restore();
  }
}

export function brassRing(ctx, x, y, r, width = 6) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#7c551f';
  ctx.lineWidth = width + 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = BRASS_LIGHT;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function gear(ctx, x, y, r, teeth = 12, color = BRASS, turn = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    ctx.fillRect(-r * 0.11, -r * 1.12, r * 0.22, r * 0.3);
    ctx.restore();
  }
  circle(ctx, 0, 0, r, color);
  circle(ctx, 0, 0, r * 0.72, '#8a6428');
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    circle(ctx, Math.cos(a) * r * 0.43, Math.sin(a) * r * 0.43, r * 0.16, '#24313d');
  }
  circle(ctx, 0, 0, r * 0.2, BRASS_LIGHT);
  circle(ctx, 0, 0, r * 0.08, '#5d421b');
  ctx.restore();
}

export function hangingLantern(ctx, x, y, scale = 1, glass = '#7fc7ad', lit = true) {
  line(ctx, x, y - 95 * scale, x, y - 34 * scale, '#2c2418', 3 * scale);
  if (lit) softGlow(ctx, x, y, 78 * scale, 'rgba(255,205,105,.8)', 0.5);
  ellipse(ctx, x, y, 27 * scale, 36 * scale, glass);
  ctx.save();
  ctx.globalAlpha = 0.35;
  ellipse(ctx, x - 8 * scale, y - 8 * scale, 8 * scale, 22 * scale, '#ffffff');
  ctx.restore();
  fillRounded(ctx, x - 17 * scale, y - 42 * scale, 34 * scale, 10 * scale, 4, '#7c551f');
  fillRounded(ctx, x - 14 * scale, y + 32 * scale, 28 * scale, 9 * scale, 4, '#7c551f');
  if (lit) {
    ellipse(ctx, x, y + 4 * scale, 7 * scale, 15 * scale, '#fff0ae');
    circle(ctx, x, y + 10 * scale, 4 * scale, '#ff9d45');
  }
  brassRing(ctx, x, y, 29 * scale, 2.5 * scale);
}

export function leaf(ctx, x, y, length, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(length * 0.25, -length * 0.3, length * 0.75, -length * 0.28, length, 0);
  ctx.bezierCurveTo(length * 0.72, length * 0.25, length * 0.28, length * 0.24, 0, 0);
  ctx.fillStyle = color;
  ctx.fill();
  line(ctx, 3, 0, length * 0.9, 0, 'rgba(220,255,220,.35)', 1.5);
  ctx.restore();
}

export function leafyPlant(ctx, x, y, scale = 1, seed = 4, palette = ['#174f45', '#216b55', '#2f8663', '#48a06e']) {
  const random = seededRandom(seed);
  for (let i = 0; i < 34; i++) {
    const angle = -Math.PI * 0.95 + random() * Math.PI * 0.95;
    const length = (55 + random() * 95) * scale;
    leaf(ctx, x + (random() - 0.5) * 45 * scale, y - random() * 35 * scale,
      length, angle, palette[i % palette.length]);
  }
  for (let i = 0; i < 9; i++) {
    curve(ctx, [[x, y], [x + (i - 4) * 10 * scale, y - 60 * scale],
      [x + (i - 4) * 24 * scale, y - 95 * scale], [x + (i - 4) * 31 * scale, y - (120 + (i % 3) * 22) * scale]],
    'rgba(35,95,70,.8)', 3 * scale);
  }
}

export function flower(ctx, x, y, r, petal = '#e9a7c5', centre = '#ffd166') {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.55, r * 0.32, petal, a);
  }
  circle(ctx, x, y, r * 0.34, centre);
}

export function woodPlanks(ctx, x, y, w, h, base = '#6d4630', dark = '#4b2d22', rows = 6) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  const random = seededRandom(Math.round(x * 13 + y * 7 + w));
  for (let i = 0; i <= rows; i++) line(ctx, x, y + (h / rows) * i, x + w, y + (h / rows) * i, dark, 2);
  for (let i = 0; i < w / 9; i++) {
    const yy = y + random() * h;
    curve(ctx, [[x + random() * w * 0.4, yy], [x + w * 0.35, yy + 3], [x + w * 0.65, yy - 3], [x + w * (0.7 + random() * 0.3), yy]],
      'rgba(45,25,18,.28)', 1.2);
  }
}

export function bottle(ctx, x, y, h, color, label = '#ead7a8', round = false) {
  const w = h * 0.42;
  if (round) ellipse(ctx, x, y - h * 0.32, w * 0.62, h * 0.34, color);
  else fillRounded(ctx, x - w / 2, y - h * 0.72, w, h * 0.72, 8, color);
  ctx.fillStyle = color;
  ctx.fillRect(x - w * 0.16, y - h, w * 0.32, h * 0.34);
  fillRounded(ctx, x - w * 0.2, y - h - 8, w * 0.4, 12, 3, '#9a6b42');
  fillRounded(ctx, x - w * 0.34, y - h * 0.48, w * 0.68, h * 0.28, 3, label);
  line(ctx, x - w * 0.22, y - h * 0.38, x + w * 0.22, y - h * 0.38, '#7b6248', 2);
  ctx.save();
  ctx.globalAlpha = 0.45;
  fillRounded(ctx, x - w * 0.34, y - h * 0.68, 5, h * 0.55, 3, '#ffffff');
  ctx.restore();
}

export function bookRow(ctx, x, y, count, seed = 8, scale = 1) {
  const colors = ['#7d3c4a', '#245f68', '#b07a35', '#43548a', '#5d6f3c', '#8c5540', '#553d70'];
  const random = seededRandom(seed);
  let cursor = x;
  for (let i = 0; i < count; i++) {
    const w = (15 + random() * 13) * scale;
    const h = (58 + random() * 28) * scale;
    fillRounded(ctx, cursor, y - h, w, h, 3, colors[i % colors.length]);
    line(ctx, cursor + 3, y - h + 9, cursor + w - 3, y - h + 9, BRASS_LIGHT, 2);
    line(ctx, cursor + 3, y - 10, cursor + w - 3, y - 10, 'rgba(244,227,187,.75)', 2);
    circle(ctx, cursor + w / 2, y - h * 0.52, 3.5 * scale, BRASS_LIGHT);
    cursor += w + 3 * scale;
  }
  return cursor;
}

export function cat(ctx, x, y, scale = 1, fur = '#26313f', ribbon = '#49b8a6', facing = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * scale, scale);
  curve(ctx, [[38, 12], [82, 8], [88, -34], [62, -48]], fur, 13);
  ellipse(ctx, 0, 8, 52, 28, fur);
  circle(ctx, -38, -14, 27, fur);
  polygon(ctx, [[-60, -30], [-54, -58], [-38, -36]], fur);
  polygon(ctx, [[-32, -38], [-18, -60], [-12, -30]], fur);
  polygon(ctx, [[-55, -35], [-52, -50], [-43, -37]], '#c98a8a');
  circle(ctx, -48, -15, 4, '#b9e6c8');
  circle(ctx, -30, -15, 4, '#b9e6c8');
  circle(ctx, -48, -15, 1.6, INK);
  circle(ctx, -30, -15, 1.6, INK);
  polygon(ctx, [[-42, -5], [-36, -5], [-39, 0]], '#d58a91');
  for (const dy of [-4, 2, 8]) {
    line(ctx, -62, dy - 4, -44, dy - 6, 'rgba(240,230,210,.7)', 1.2);
    line(ctx, -34, dy - 6, -16, dy - 4, 'rgba(240,230,210,.7)', 1.2);
  }
  polygon(ctx, [[-24, 4], [-2, -5], [-4, 15]], ribbon);
  polygon(ctx, [[-24, 4], [-42, 14], [-20, 18]], ribbon);
  circle(ctx, -23, 6, 6, BRASS_LIGHT);
  ellipse(ctx, -28, 34, 22, 8, fur);
  ellipse(ctx, 28, 34, 24, 8, fur);
  ctx.restore();
}

export function owl(ctx, x, y, scale = 1, turn = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 0, 18, 34, 48, '#8a5a33');
  ellipse(ctx, 0, 28, 23, 34, '#c99a63');
  for (let row = 0; row < 4; row++) for (let i = -2; i <= 2; i++)
    ctx.beginPath(), ctx.arc(i * 9, 10 + row * 13, 6, 0.15 * Math.PI, 0.85 * Math.PI),
    ctx.strokeStyle = '#7c4f2c', ctx.lineWidth = 2, ctx.stroke();
  ellipse(ctx, -31, 20, 13, 38, '#6f4528', 0.18);
  ellipse(ctx, 31, 20, 13, 38, '#6f4528', -0.18);
  ctx.save();
  ctx.translate(turn * 8, 0);
  circle(ctx, 0, -28, 31, '#9a683c');
  polygon(ctx, [[-28, -45], [-34, -72], [-10, -54]], '#6f4528');
  polygon(ctx, [[28, -45], [34, -72], [10, -54]], '#6f4528');
  circle(ctx, -13, -30, 14, CREAM);
  circle(ctx, 13, -30, 14, CREAM);
  circle(ctx, -13 + turn * 4, -30, 7, '#243b3a');
  circle(ctx, 13 + turn * 4, -30, 7, '#243b3a');
  circle(ctx, -15 + turn * 4, -33, 2.4, '#fff');
  circle(ctx, 11 + turn * 4, -33, 2.4, '#fff');
  polygon(ctx, [[-6, -18], [6, -18], [0, -7]], '#e0a83e');
  ctx.restore();
  line(ctx, -14, 64, -18, 76, '#d8a84e', 4);
  line(ctx, 14, 64, 18, 76, '#d8a84e', 4);
  ctx.restore();
}

export function bunting(ctx, x1, y1, x2, y2, sag = 45, colors = ['#e26d5a', '#f2c14e', '#3d9b8f', '#7d6bb0', '#e9a7c5']) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(35,28,24,.85)';
  ctx.lineWidth = 3;
  ctx.stroke();
  const count = Math.max(6, Math.round(Math.abs(x2 - x1) / 52));
  for (let i = 0; i < count; i++) {
    const t0 = i / count, t1 = (i + 0.78) / count, tm = (t0 + t1) / 2;
    const point = t => [
      (1-t)*(1-t)*x1 + 2*(1-t)*t*(x1+x2)/2 + t*t*x2,
      (1-t)*(1-t)*y1 + 2*(1-t)*t*(Math.max(y1,y2)+sag) + t*t*y2,
    ];
    const [ax, ay] = point(t0), [bx, by] = point(t1), [mx, my] = point(tm);
    polygon(ctx, [[ax, ay], [bx, by], [mx, my + 42]], colors[i % colors.length]);
    line(ctx, ax, ay, mx, my + 40, 'rgba(255,255,255,.22)', 1.5);
  }
}

export function framedPicture(ctx, x, y, w, h, painter) {
  fillRounded(ctx, x - 10, y - 10, w + 20, h + 20, 8, '#6d4b20');
  fillRounded(ctx, x - 5, y - 5, w + 10, h + 10, 5, BRASS_LIGHT);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  painter(x, y, w, h);
  ctx.restore();
  ctx.strokeStyle = 'rgba(50,35,18,.7)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
}

export function vignette(ctx) {
  const gradient = ctx.createRadialGradient(460, 380, 260, 460, 400, 720);
  gradient.addColorStop(0, 'rgba(0,0,0,0)');
  gradient.addColorStop(1, 'rgba(5,8,18,.38)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
}

export function captionPlate(ctx, x, y, text) {
  ctx.save();
  ctx.font = '700 17px Georgia, serif';
  const w = ctx.measureText(text).width + 30;
  fillRounded(ctx, x - w / 2, y - 16, w, 32, 7, 'rgba(32,27,24,.88)');
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 1.5;
  roundedRect(ctx, x - w / 2, y - 16, w, 32, 7);
  ctx.stroke();
  ctx.fillStyle = CREAM;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
  ctx.restore();
}
