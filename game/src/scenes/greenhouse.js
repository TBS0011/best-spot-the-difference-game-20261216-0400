import {
  BRASS, BRASS_LIGHT, CREAM, brassRing, bunting, captionPlate, cat, circle,
  curve, ellipse, fillRounded, flower, gear, hangingLantern, leaf, leafyPlant,
  line, owl, paperGrain, polygon, seededRandom, softGlow, starField,
  verticalGradient, vignette, woodPlanks,
} from '../painting-primitives.js';

function glassDome(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 0, 800, [
    [0, '#132a4a'], [0.42, '#1b4256'], [0.72, '#173d3d'], [1, '#10251f'],
  ]);
  ctx.fillRect(0, 0, 920, 800);
  starField(ctx, 1917, 470, 190);
  softGlow(ctx, 460, 150, 360, 'rgba(94,178,190,.55)', 0.42);
  // distant pines and a moonlit garden wall
  const random = seededRandom(77);
  for (let x = -20; x < 950; x += 42) {
    const h = 150 + random() * 130;
    polygon(ctx, [[x, 560], [x + 28, 560 - h], [x + 58, 560]], x % 84 ? '#12332f' : '#174239');
    polygon(ctx, [[x + 8, 500], [x + 28, 545 - h], [x + 50, 500]], '#1a4a3e');
  }
  ctx.fillStyle = '#23483f';
  ctx.fillRect(0, 535, 920, 55);
  for (let x = 0; x < 920; x += 58) {
    ctx.strokeStyle = 'rgba(190,220,190,.16)';
    ctx.strokeRect(x + 3, 542, 50, 40);
  }
  // glass panes
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(35, 650); ctx.lineTo(35, 300);
  ctx.bezierCurveTo(50, 90, 230, 28, 460, 28);
  ctx.bezierCurveTo(690, 28, 870, 90, 885, 300);
  ctx.lineTo(885, 650); ctx.closePath();
  ctx.clip();
  ctx.fillStyle = 'rgba(126,199,205,.10)';
  ctx.fillRect(0, 0, 920, 680);
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(460 + i * 18, 30);
    ctx.bezierCurveTo(460 + i * 62, 130, 460 + i * 58, 330, 460 + i * 56, 660);
    ctx.strokeStyle = 'rgba(164,218,220,.34)';
    ctx.lineWidth = i === 0 ? 4 : 2;
    ctx.stroke();
  }
  for (const y of [105, 180, 265, 360, 465, 575]) {
    ctx.beginPath();
    ctx.ellipse(460, y + 90, 470, 120, 0, Math.PI, Math.PI * 2);
    ctx.strokeStyle = 'rgba(164,218,220,.28)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  for (let i = 0; i < 46; i++) {
    const r = seededRandom(400 + i);
    const x = 70 + r() * 780, y = 70 + r() * 430;
    line(ctx, x, y, x + 24, y + 58, 'rgba(220,250,255,.10)', 7);
  }
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(35, 665); ctx.lineTo(35, 300);
  ctx.bezierCurveTo(50, 90, 230, 28, 460, 28);
  ctx.bezierCurveTo(690, 28, 870, 90, 885, 300);
  ctx.lineTo(885, 665);
  ctx.strokeStyle = '#7c551f'; ctx.lineWidth = 13; ctx.stroke();
  ctx.strokeStyle = BRASS_LIGHT; ctx.lineWidth = 6; ctx.stroke();
}

function tiledFloor(ctx) {
  polygon(ctx, [[0, 800], [35, 575], [885, 575], [920, 800]], '#173631');
  for (let i = 0; i <= 12; i++) {
    line(ctx, 35 + i * 71, 575, i * 84 - 45, 800, 'rgba(126,190,170,.28)', 2);
  }
  for (const y of [600, 635, 680, 735, 800]) line(ctx, 0, y, 920, y, 'rgba(126,190,170,.24)', 2);
  const random = seededRandom(913);
  for (let i = 0; i < 70; i++) {
    const x = random() * 920, y = 590 + random() * 200;
    ellipse(ctx, x, y, 8 + random() * 22, 3 + random() * 5, 'rgba(92,160,145,.16)');
  }
  ellipse(ctx, 460, 690, 190, 58, '#1d4a43');
  ctx.beginPath(); ctx.ellipse(460, 690, 190, 58, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(240,207,122,.55)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(460, 690, 145, 40, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(126,190,170,.5)'; ctx.stroke();
}

function roseWindow(ctx, variant) {
  softGlow(ctx, 460, 125, 130, 'rgba(90,200,205,.75)', 0.5);
  circle(ctx, 460, 125, 78, '#17394c');
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const colors = ['#2b7f83', '#d99a45', '#3d5f9e', '#67b8a0'];
    polygon(ctx, [[460, 125],
      [460 + Math.cos(a) * 74, 125 + Math.sin(a) * 74],
      [460 + Math.cos(a + 0.34) * 74, 125 + Math.sin(a + 0.34) * 74]], colors[i % 4]);
  }
  brassRing(ctx, 460, 125, 78, 7);
  brassRing(ctx, 460, 125, 49, 4);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    circle(ctx, 460 + Math.cos(a) * 62, 125 + Math.sin(a) * 62, 10, i % 2 ? '#f0cf7a' : '#7fd1c0');
  }
  circle(ctx, 460, 125, 34, variant ? '#e9a83e' : '#35b6c9');
  ctx.save(); ctx.translate(460, 125);
  for (let i = 0; i < 12; i++) {
    ctx.rotate(Math.PI / 6);
    polygon(ctx, [[0, -6], [7, 0], [0, -30], [-7, 0]], '#fff0bd');
  }
  ctx.restore();
  circle(ctx, 460, 125, 9, '#fff7d6');
}

function moon(ctx, variant) {
  softGlow(ctx, 150, 120, 105, 'rgba(255,224,150,.85)', 0.55);
  circle(ctx, 150, 120, 45, '#f3d98b');
  circle(ctx, 132, 104, 8, '#dfbd70'); circle(ctx, 168, 140, 6, '#dfbd70');
  circle(ctx, 158, 96, 5, '#e8c97d');
  if (!variant) circle(ctx, 178, 112, 42, '#17334f');
  else {
    ctx.beginPath(); ctx.arc(150, 120, 45, -Math.PI / 2, Math.PI / 2);
    ctx.bezierCurveTo(128, 145, 128, 95, 150, 75);
    ctx.fillStyle = '#17334f'; ctx.fill();
  }
  brassRing(ctx, 150, 120, 52, 3);
}

function columnsAndVines(ctx, variant) {
  for (const x of [72, 848]) {
    ctx.fillStyle = verticalGradient(ctx, 250, 680, [[0, '#a87c3c'], [0.5, '#755426'], [1, '#4f3a1e']]);
    ctx.fillRect(x - 17, 260, 34, 420);
    fillRounded(ctx, x - 29, 238, 58, 28, 6, BRASS);
    fillRounded(ctx, x - 30, 665, 60, 24, 5, '#5d421b');
    for (let y = 292; y < 660; y += 46) line(ctx, x - 17, y, x + 17, y, 'rgba(255,224,150,.35)', 2);
  }
  for (const [x, dir, seed] of [[92, 1, 31], [828, -1, 47]]) {
    const random = seededRandom(seed);
    curve(ctx, [[x, 690], [x + dir * 55, 560], [x - dir * 25, 430], [x + dir * 35, 270]], '#2b7355', 6);
    for (let i = 0; i < 30; i++) {
      const y = 285 + i * 14 + random() * 8;
      leaf(ctx, x + dir * (random() * 38 - 8), y, 34 + random() * 38,
        dir > 0 ? -0.7 + random() : Math.PI + 0.7 - random(), i % 3 ? '#2f8663' : '#48a06e');
    }
  }
  const blooms = variant ? [[105, 330], [92, 430], [118, 500]] :
    [[105, 330], [92, 405], [118, 468], [96, 530]];
  for (const [x, y] of blooms) flower(ctx, x, y, 21, '#bfe9dc', '#f2c14e');
  for (const [x, y] of [[820, 330], [838, 475], [812, 565]]) flower(ctx, x, y, 17, '#e9a7c5', '#ffe1a0');
}

function fountain(ctx, variant) {
  softGlow(ctx, 460, 540, 170, 'rgba(80,190,205,.65)', 0.4);
  ellipse(ctx, 460, 610, 150, 42, '#284d55');
  ellipse(ctx, 460, 600, 138, 36, '#2e8290');
  ellipse(ctx, 460, 596, 118, 28, '#45aabd');
  const random = seededRandom(61);
  for (let i = 0; i < 42; i++) {
    const x = 350 + random() * 220, y = 580 + random() * 35;
    line(ctx, x, y, x + 12 + random() * 20, y, 'rgba(210,250,255,.55)', 2);
  }
  polygon(ctx, [[438, 610], [482, 610], [474, 500], [446, 500]], '#8a6428');
  ellipse(ctx, 460, 500, 72, 18, '#a87c3c');
  ellipse(ctx, 460, 494, 62, 14, '#3d9aaa');
  ctx.fillStyle = '#755426'; ctx.fillRect(452, 445, 16, 58);
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      curve(ctx, [[460, 452 + i * 5], [460 + dir * (45 + i * 9), 430 + i * 8],
        [460 + dir * (82 + i * 10), 490], [460 + dir * (88 + i * 9), 590]],
      'rgba(170,235,245,.72)', 2.5);
    }
  }
  softGlow(ctx, 460, 430, 62, variant ? 'rgba(240,100,120,.8)' : 'rgba(70,230,190,.8)', 0.65);
  polygon(ctx, [[460, 382], [492, 430], [460, 482], [428, 430]], variant ? '#e8506d' : '#25c7a5');
  polygon(ctx, [[460, 382], [492, 430], [460, 430]], variant ? '#ff8ba0' : '#7ce8cf');
  polygon(ctx, [[460, 430], [428, 430], [460, 482]], variant ? '#b92f4d' : '#15967e');
  line(ctx, 428, 430, 492, 430, 'rgba(255,255,255,.75)', 2);
}

function pottingBench(ctx, variant) {
  woodPlanks(ctx, 625, 620, 255, 24, '#7a5136', '#4b2d22', 2);
  for (const x of [650, 845]) { ctx.fillStyle = '#4b2d22'; ctx.fillRect(x, 640, 18, 105); }
  line(ctx, 650, 705, 863, 705, '#4b2d22', 10);
  // clock difference
  circle(ctx, 720, 590, 43, '#5d421b');
  circle(ctx, 720, 590, 36, CREAM);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    line(ctx, 720 + Math.cos(a) * 29, 590 + Math.sin(a) * 29,
      720 + Math.cos(a) * 34, 590 + Math.sin(a) * 34, '#4a3a28', i % 3 ? 2 : 3);
  }
  const hour = variant ? -0.5 : 2.25, minute = variant ? 2.7 : -1.25;
  line(ctx, 720, 590, 720 + Math.cos(hour) * 19, 590 + Math.sin(hour) * 19, '#26313f', 5);
  line(ctx, 720, 590, 720 + Math.cos(minute) * 28, 590 + Math.sin(minute) * 28, '#26313f', 3);
  circle(ctx, 720, 590, 5, BRASS);
  const bottles = [[655, '#3d9b8f'], [682, '#d99a45'], [782, '#7d6bb0'], [812, '#c65f4e'], [842, '#3d7f9e']];
  for (const [x, color] of bottles) {
    fillRounded(ctx, x - 11, 565, 22, 55, 7, color);
    ctx.fillStyle = color; ctx.fillRect(x - 5, 548, 10, 20);
    fillRounded(ctx, x - 7, 540, 14, 10, 3, '#9a6b42');
    fillRounded(ctx, x - 8, 585, 16, 18, 2, CREAM);
  }
  for (let i = 0; i < 5; i++) {
    fillRounded(ctx, 655 + i * 42, 718, 32, 28, 4, i % 2 ? '#a85f3d' : '#2f6f68');
    leafyPlant(ctx, 671 + i * 42, 722, 0.34, 200 + i);
  }
}

function wateringCan(ctx, variant) {
  ctx.save(); ctx.translate(205, 612); ctx.scale(variant ? -1 : 1, 1);
  ellipse(ctx, 0, 48, 72, 12, 'rgba(0,0,0,.28)');
  fillRounded(ctx, -48, -28, 88, 72, 14, '#b06a35');
  fillRounded(ctx, -48, -28, 88, 16, 8, '#d18a4a');
  polygon(ctx, [[35, 8], [92, -34], [104, -18], [42, 28]], '#9a5a2e');
  ellipse(ctx, 100, -27, 18, 10, '#d8a05c', -0.6);
  ctx.beginPath(); ctx.arc(-42, 2, 34, Math.PI * 0.45, Math.PI * 1.55);
  ctx.strokeStyle = '#7c4a26'; ctx.lineWidth = 9; ctx.stroke();
  ctx.beginPath(); ctx.arc(-2, -30, 38, Math.PI, Math.PI * 2);
  ctx.strokeStyle = '#7c4a26'; ctx.lineWidth = 7; ctx.stroke();
  circle(ctx, -2, 8, 17, '#8a542c'); flower(ctx, -2, 8, 12, '#f0cf7a', '#7c4a26');
  ctx.restore();
}

function patternedPot(ctx, variant) {
  leafyPlant(ctx, 380, 610, 0.72, 515);
  for (const [x, y, c] of [[330, 520, '#e9a7c5'], [380, 495, '#f2c14e'], [430, 525, '#b49ae0'], [355, 555, '#7fd1c0']])
    flower(ctx, x, y, 17, c, '#fff0bd');
  polygon(ctx, [[325, 610], [435, 610], [418, 705], [342, 705]], '#a85f3d');
  fillRounded(ctx, 318, 596, 124, 24, 6, '#c47448');
  ctx.save();
  ctx.beginPath(); ctx.moveTo(325, 620); ctx.lineTo(435, 620); ctx.lineTo(418, 705); ctx.lineTo(342, 705); ctx.closePath(); ctx.clip();
  if (variant) {
    ctx.strokeStyle = '#f4d58a'; ctx.lineWidth = 5; ctx.beginPath();
    for (let x = 320; x <= 440; x += 20) ctx.lineTo(x, 650 + ((x / 20) % 2 ? -13 : 13));
    ctx.stroke();
    for (let x = 340; x < 435; x += 24) circle(ctx, x, 685, 5, '#f4d58a');
  } else {
    for (const y of [638, 662, 688]) line(ctx, 318, y, 442, y, '#f4d58a', 5);
  }
  ctx.restore();
}

export function paintGreenhouse(ctx, side) {
  const v = side === 1;
  glassDome(ctx);
  moon(ctx, v);
  roseWindow(ctx, v);
  gear(ctx, 255, 165, 42, 12, BRASS, 0.2);
  gear(ctx, 625, 190, 36, 11, '#a87c3c', 0.7);
  if (!v) gear(ctx, 742, 150, 46, 13, BRASS, 0.1);
  else { brassRing(ctx, 742, 150, 20, 5); circle(ctx, 742, 150, 7, '#5d421b'); }
  gear(ctx, 835, 235, 27, 10, '#8a6428', 0.4);
  bunting(ctx, 90, 245, 360, 205, 38, ['#2f8663', '#f2c14e', '#3d9b8f', '#e9a7c5']);
  bunting(ctx, 570, 205, 845, 255, 42, ['#3d9b8f', '#e9a7c5', '#f2c14e', '#2f8663']);
  hangingLantern(ctx, 300, 245, 1.05, v ? '#315d5a' : '#7fc7ad', !v);
  if (!v) for (const [x, y] of [[282, 225], [315, 238], [296, 270], [322, 272], [278, 260]]) {
    softGlow(ctx, x, y, 18, 'rgba(255,230,130,.9)', 0.8); circle(ctx, x, y, 3.5, '#fff3a0');
  }
  hangingLantern(ctx, 560, 255, 0.9, '#8ec9b8', true);
  hangingLantern(ctx, 805, 300, 0.8, '#d9b36c', true);
  hangingLantern(ctx, 170, 300, 0.75, '#6fb7a5', true);
  columnsAndVines(ctx, v);
  tiledFloor(ctx);
  // layered planting beds
  for (const [x, y, s, seed] of [[150, 610, 1.15, 12], [275, 590, 0.9, 22], [650, 600, 1.0, 32],
    [790, 585, 1.18, 42], [85, 680, 0.8, 52], [855, 685, 0.82, 62]]) leafyPlant(ctx, x, y, s, seed);
  for (const [x, y, c] of [[180, 480, '#e9a7c5'], [255, 525, '#f2c14e'], [680, 485, '#b49ae0'],
    [760, 530, '#7fd1c0'], [835, 470, '#f0a35e'], [120, 575, '#f2c14e'], [610, 545, '#e9a7c5']])
    flower(ctx, x, y, 16, c, '#fff0bd');
  // irrigation pipes and valves
  curve(ctx, [[70, 660], [240, 625], [650, 650], [870, 625]], '#8a6428', 8);
  curve(ctx, [[70, 660], [240, 625], [650, 650], [870, 625]], BRASS_LIGHT, 3);
  for (const x of [180, 330, 600, 770]) { gear(ctx, x, 642, 17, 8, '#b5453c', x / 100); }
  fountain(ctx, v);
  // owl on a brass perch
  line(ctx, 650, 385, 650, 610, '#7c551f', 7);
  line(ctx, 575, 385, 725, 385, '#a87c3c', 8);
  ellipse(ctx, 650, 615, 48, 10, '#5d421b');
  owl(ctx, 650, 302, 1.08, v ? 1 : -1);
  if (!v) {
    ctx.save(); ctx.translate(815, 385);
    ellipse(ctx, -28, -8, 34, 18, '#8fe3cf', -0.55);
    ellipse(ctx, 28, -8, 34, 18, '#8fe3cf', 0.55);
    ellipse(ctx, -22, 18, 25, 13, '#4fb8a2', 0.45);
    ellipse(ctx, 22, 18, 25, 13, '#4fb8a2', -0.45);
    ellipse(ctx, 0, 2, 7, 28, '#315d5a');
    circle(ctx, -30, -10, 7, '#f2c14e'); circle(ctx, 30, -10, 7, '#f2c14e');
    curve(ctx, [[0, -24], [-18, -48], [-34, -50], [-46, -38]], CREAM, 2);
    curve(ctx, [[0, -24], [18, -48], [34, -50], [46, -38]], CREAM, 2);
    ctx.restore();
  }
  wateringCan(ctx, v);
  patternedPot(ctx, v);
  pottingBench(ctx, v);
  ellipse(ctx, 560, 748, 82, 14, 'rgba(0,0,0,.3)');
  cat(ctx, 560, 708, 1.12, '#46536a', v ? '#ff5f7d' : '#35e0c2', 1);
  captionPlate(ctx, 460, 770, '✦  THE CLOCKWORK GREENHOUSE  ✦');
  paperGrain(ctx, 2026, 700);
  vignette(ctx);
}
