import {
  BRASS, BRASS_LIGHT, CREAM, brassRing, bunting, captionPlate, cat, circle,
  curve, ellipse, fillRounded, flower, hangingLantern, line, paperGrain,
  polygon, seededRandom, softGlow, starField, verticalGradient, vignette,
  woodPlanks,
} from '../painting-primitives.js';

function firework(ctx, x, y, colors, scale = 1) {
  softGlow(ctx, x, y, 105 * scale, 'rgba(255,190,100,.65)', 0.42);
  for (let ring = 0; ring < 3; ring++) {
    const count = 18 - ring * 3;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.22;
      const r0 = (18 + ring * 18) * scale, r1 = (58 + ring * 22) * scale;
      curve(ctx, [[x + Math.cos(a) * r0, y + Math.sin(a) * r0],
        [x + Math.cos(a) * (r0 + r1) / 2, y + Math.sin(a) * (r0 + r1) / 2 - 5],
        [x + Math.cos(a) * r1, y + Math.sin(a) * r1 + 8],
        [x + Math.cos(a) * (r1 + 12), y + Math.sin(a) * (r1 + 12) + 18]],
      colors[(i + ring) % colors.length], 3);
      circle(ctx, x + Math.cos(a) * (r1 + 14), y + Math.sin(a) * (r1 + 14) + 20, 3.2, colors[i % colors.length]);
    }
  }
  circle(ctx, x, y, 7 * scale, '#fff3c4');
}

function lighthouse(ctx, variant) {
  polygon(ctx, [[745, 520], [790, 430], [875, 420], [920, 520]], '#33404d');
  polygon(ctx, [[760, 520], [800, 455], [850, 445], [900, 520]], '#435261');
  for (let i = 0; i < 18; i++) {
    const r = seededRandom(700 + i);
    ellipse(ctx, 755 + r() * 150, 465 + r() * 55, 12 + r() * 20, 6 + r() * 8, i % 2 ? '#2b3642' : '#52616e');
  }
  ctx.save();
  ctx.beginPath(); ctx.moveTo(786, 470); ctx.lineTo(800, 205); ctx.lineTo(850, 205); ctx.lineTo(866, 470); ctx.closePath(); ctx.clip();
  const bands = ['#e8dcc4', '#c84f45', '#e8dcc4', '#c84f45', '#e8dcc4', '#c84f45'];
  bands.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(780, 205 + i * 46, 95, 47); });
  ctx.fillStyle = 'rgba(70,40,35,.22)'; ctx.fillRect(838, 200, 35, 275);
  ctx.restore();
  for (const y of [285, 365, 430]) {
    fillRounded(ctx, 812, y, 26, 38, 12, '#263746');
    fillRounded(ctx, 817, y + 5, 16, 28, 8, '#ffd98a');
    line(ctx, 825, y + 5, 825, y + 33, '#6d5638', 2);
  }
  fillRounded(ctx, 806, 425, 38, 58, 16, '#33465a');
  circle(ctx, 836, 455, 4, BRASS_LIGHT);
  fillRounded(ctx, 782, 198, 86, 16, 5, '#26313f');
  for (let x = 790; x < 870; x += 12) line(ctx, x, 170, x, 202, '#26313f', 3);
  line(ctx, 784, 172, 868, 172, '#26313f', 4);
  if (!variant) {
    softGlow(ctx, 825, 170, 78, 'rgba(255,220,130,.95)', 0.8);
    polygon(ctx, [[825, 170], [758, 142], [758, 198]], 'rgba(255,224,150,.28)');
  }
  fillRounded(ctx, 798, 138, 54, 66, 8, '#26313f');
  fillRounded(ctx, 805, 145, 40, 52, 6, variant ? '#33465a' : '#ffe09a');
  if (!variant) { circle(ctx, 825, 170, 17, '#fff7d6'); circle(ctx, 825, 170, 8, '#ffb84d'); }
  for (const x of [812, 825, 838]) line(ctx, x, 145, x, 197, '#26313f', 3);
  polygon(ctx, [[790, 140], [825, 92], [862, 140]], '#9c3f3a');
  circle(ctx, 825, 88, 7, BRASS_LIGHT);
}

function tallShip(ctx, variant) {
  // rigging first, then sails, hull and festival dressing
  for (const x of [425, 500, 575]) line(ctx, x, 150, x, 430, '#3a2a20', x === 500 ? 8 : 6);
  for (const [x1, y1, x2, y2] of [[425,155,340,430],[425,155,500,150],[500,145,350,435],[500,145,660,435],[575,160,500,150],[575,160,675,430],[425,250,575,250],[425,340,575,340]])
    line(ctx, x1, y1, x2, y2, 'rgba(35,28,24,.72)', 2);
  const sail = (x, y, w, h, color = '#ead9b8') => {
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y + 12, x + w / 2, y);
    ctx.quadraticCurveTo(x + w * 0.38, y + h / 2, x + w / 2 - 8, y + h);
    ctx.quadraticCurveTo(x, y + h + 14, x - w / 2 + 8, y + h);
    ctx.quadraticCurveTo(x - w * 0.38, y + h / 2, x - w / 2, y);
    ctx.fillStyle = color; ctx.fill();
    ctx.strokeStyle = 'rgba(120,90,60,.55)'; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 1; i < 5; i++) curve(ctx, [[x-w/2+8,y+h*i/5],[x-w/6,y+h*i/5+8],[x+w/6,y+h*i/5+8],[x+w/2-8,y+h*i/5]], 'rgba(150,115,75,.3)', 1.5);
  };
  sail(425, 190, 112, 82); sail(425, 292, 132, 92, '#dfc9a4');
  sail(500, 205, 138, 92); sail(500, 315, 158, 88, '#f0e0c0');
  sail(575, 198, 104, 78, '#e4d0aa'); sail(575, 296, 122, 86);
  // painted moons on sails
  for (const [x, y] of [[425, 335], [575, 338]]) {
    circle(ctx, x, y, 24, '#2d5f73'); circle(ctx, x + 9, y - 4, 20, '#ead9b8');
    circle(ctx, x + 25, y - 18, 4, '#d99a45');
  }
  flower(ctx, 500, 358, 25, '#c65f4e', '#f2c14e');
  // pennant difference
  line(ctx, 500, 145, 500, 205, '#3a2a20', 4);
  if (variant) {
    polygon(ctx, [[500, 148], [575, 168], [500, 192]], '#2f7f7a');
    polygon(ctx, [[500, 148], [540, 160], [500, 172]], '#f2c14e');
    circle(ctx, 522, 170, 9, CREAM);
  } else {
    polygon(ctx, [[500, 148], [582, 160], [548, 174], [582, 190], [500, 194]], '#c84f45');
    circle(ctx, 525, 171, 12, '#f2c14e'); circle(ctx, 529, 168, 10, '#c84f45');
  }
  bunting(ctx, 350, 300, 500, 250, 35);
  bunting(ctx, 500, 250, 665, 315, 38);
  // hull
  ctx.beginPath();
  ctx.moveTo(330, 420); ctx.quadraticCurveTo(500, 455, 680, 415);
  ctx.lineTo(635, 500); ctx.quadraticCurveTo(500, 535, 375, 500); ctx.closePath();
  ctx.fillStyle = '#5a3828'; ctx.fill();
  ctx.save(); ctx.clip();
  woodPlanks(ctx, 320, 410, 380, 130, '#6d4630', '#3f281d', 6);
  ctx.fillStyle = '#2d5f73'; ctx.fillRect(320, 418, 380, 24);
  ctx.fillStyle = BRASS_LIGHT; ctx.fillRect(320, 442, 380, 6);
  ctx.restore();
  polygon(ctx, [[665, 420], [735, 360], [748, 372], [680, 438]], '#4b2d22');
  circle(ctx, 742, 365, 13, BRASS); flower(ctx, 742, 365, 10, '#f2c14e', '#c84f45');
  const ports = variant ? [405, 455, 505, 605] : [405, 455, 505, 555, 605];
  // hotspot is centred at 500,388 in data; draw a decorative cabin row there too
  fillRounded(ctx, 405, 360, 190, 58, 8, '#33465a');
  for (const x of ports) {
    const xx = x - 5;
    circle(ctx, xx, 389, 17, BRASS); circle(ctx, xx, 389, 12, '#ffd98a');
    line(ctx, xx - 12, 389, xx + 12, 389, '#7c551f', 2); line(ctx, xx, 377, xx, 401, '#7c551f', 2);
  }
  for (let x = 380; x <= 630; x += 42) { circle(ctx, x, 472, 10, BRASS); circle(ctx, x, 472, 6, '#263746'); }
  captionPlate(ctx, 500, 512, 'S.S. LUNA');
}

function marketStall(ctx, variant) {
  for (const x of [72, 268]) { ctx.fillStyle = '#4b2d22'; ctx.fillRect(x, 390, 14, 230); }
  // awning difference: stripe palette, hotspot covers whole canopy
  ctx.save();
  ctx.beginPath(); ctx.moveTo(45, 425); ctx.quadraticCurveTo(170, 350, 300, 425);
  ctx.lineTo(285, 465); ctx.quadraticCurveTo(170, 430, 60, 465); ctx.closePath(); ctx.clip();
  const colors = variant ? ['#2f7f7a', '#f0dfbd'] : ['#c84f45', '#f0dfbd'];
  for (let i = 0; i < 10; i++) { ctx.fillStyle = colors[i % 2]; ctx.fillRect(38 + i * 28, 340, 29, 140); }
  ctx.fillStyle = 'rgba(60,35,30,.18)'; ctx.fillRect(38, 430, 270, 45);
  ctx.restore();
  for (let x = 58; x <= 292; x += 26) circle(ctx, x, 462, 13, (x / 26) % 2 ? colors[0] : colors[1]);
  woodPlanks(ctx, 62, 585, 230, 28, '#7a5136', '#4b2d22', 2);
  ctx.fillStyle = '#4b2d22'; ctx.fillRect(78, 610, 16, 80); ctx.fillRect(258, 610, 16, 80);
  // crates, fruit, jars and instruments
  for (const [x, y, c] of [[92,545,'#e58a3c'],[150,548,'#c84f45'],[232,545,'#7d9b4a']]) {
    woodPlanks(ctx, x - 34, y, 68, 42, '#8a6242', '#5a3d28', 3);
    for (let i = 0; i < 12; i++) circle(ctx, x - 24 + (i % 4) * 16, y - 4 - Math.floor(i / 4) * 13, 9, c);
  }
  for (let i = 0; i < 6; i++) hangingLantern(ctx, 82 + i * 38, 505, 0.42, ['#e26d5a','#f2c14e','#3d9b8f'][i % 3], true);
  // fox mask difference
  ctx.save(); ctx.translate(190, 548);
  polygon(ctx, [[-34,-42],[-42,-82],[-8,-58]], '#d97b3f');
  polygon(ctx, [[34,-42],[42,-82],[8,-58]], '#d97b3f');
  ellipse(ctx, 0, -18, 40, 46, '#e58a3c');
  polygon(ctx, [[-34,2],[34,2],[0,48]], '#f4e3bb');
  ellipse(ctx, -16, -22, 10, 6, '#26313f', -0.2); ellipse(ctx, 16, -22, 10, 6, '#26313f', 0.2);
  polygon(ctx, [[-8,24],[8,24],[0,36]], '#26313f');
  flower(ctx, 0, -48, 12, '#3d9b8f', '#f2c14e');
  if (!variant) for (let i = -2; i <= 2; i++) {
    curve(ctx, [[i*7,-38],[i*10,-5],[i*12,25],[i*14,58]], i % 2 ? '#f2c14e' : '#c84f45', 3);
    circle(ctx, i * 14, 62, 5, BRASS_LIGHT);
  }
  ctx.restore();
  captionPlate(ctx, 172, 650, 'MOON MARKET');
}

function water(ctx, variant) {
  ctx.fillStyle = verticalGradient(ctx, 500, 800, [[0, '#1d4a63'], [0.5, '#173c57'], [1, '#102b42']]);
  ctx.fillRect(0, 505, 920, 295);
  const random = seededRandom(1234);
  for (let i = 0; i < 260; i++) {
    const x = random() * 920, y = 520 + random() * 270, w = 12 + random() * 55;
    curve(ctx, [[x,y],[x+w*0.3,y-4],[x+w*0.7,y+4],[x+w,y]],
      i % 5 ? 'rgba(130,200,220,.28)' : 'rgba(255,210,140,.42)', 2);
  }
  for (const x of [170, 500, 825]) for (let i = 0; i < 24; i++) {
    const y = 525 + i * 11, w = 18 + (i % 5) * 13;
    line(ctx, x - w / 2 + Math.sin(i * 2.2) * 14, y, x + w / 2 + Math.sin(i * 2.2) * 14, y,
      x === 170 ? 'rgba(240,140,120,.4)' : 'rgba(255,215,140,.42)', 3);
  }
  // floating lantern count
  const spots = variant ? [[390,728],[470,740],[550,728]] : [[360,728],[425,742],[490,728],[555,742],[610,724]];
  for (const [x, y] of spots) {
    softGlow(ctx, x, y, 48, 'rgba(255,190,90,.8)', 0.55);
    polygon(ctx, [[x-28,y+12],[x+28,y+12],[x+16,y+26],[x-16,y+26]], '#7a5136');
    fillRounded(ctx, x - 15, y - 18, 30, 32, 6, '#f2c14e');
    line(ctx, x, y - 18, x, y + 14, '#a86f25', 2);
    ellipse(ctx, x, y, 6, 11, '#fff3c4');
  }
}

function dock(ctx, variant) {
  woodPlanks(ctx, 0, 620, 920, 58, '#6d4a34', '#3f2a20', 4);
  for (let x = 35; x < 920; x += 92) {
    ctx.fillStyle = '#3f2a20'; ctx.fillRect(x, 665, 20, 105);
    fillRounded(ctx, x - 5, 600, 30, 34, 7, '#4b3327');
    brassRing(ctx, x + 10, 612, 10, 3);
  }
  // rope coil difference
  if (!variant) for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.ellipse(370, 600 - i * 5, 58 - i * 7, 18 - i * 2, 0, 0, Math.PI * 2);
    ctx.strokeStyle = i % 2 ? '#c9a36c' : '#a87f4e'; ctx.lineWidth = 7; ctx.stroke();
  }
  for (const [x, c] of [[105,'#2f6f68'],[300,'#8c5540'],[700,'#43548a'],[850,'#7d3c4a']]) {
    fillRounded(ctx, x - 34, 650, 68, 72, 12, c);
    for (const y of [668, 690, 712]) line(ctx, x - 34, y, x + 34, y, '#3a2a20', 5);
    ellipse(ctx, x, 650, 34, 9, '#c9a36c');
  }
  cat(ctx, 735, 690, 0.82, '#3a3348', '#f2c14e', -1);
}

function rowboatAndGull(ctx, variant) {
  ctx.beginPath(); ctx.moveTo(520, 675); ctx.quadraticCurveTo(625, 715, 745, 670);
  ctx.lineTo(710, 725); ctx.quadraticCurveTo(625, 750, 555, 722); ctx.closePath();
  ctx.fillStyle = '#2f6f68'; ctx.fill();
  ctx.strokeStyle = BRASS_LIGHT; ctx.lineWidth = 4; ctx.stroke();
  for (const x of [575, 635, 690]) line(ctx, x, 682, x - 8, 718, 'rgba(20,50,50,.55)', 5);
  woodPlanks(ctx, 560, 682, 145, 14, '#8a6242', '#5a3d28', 1);
  line(ctx, 625, 690, 625, 590, '#4b2d22', 6);
  hangingLantern(ctx, 625, 640, 0.9, variant ? '#33465a' : '#f2c14e', !variant);
  // gull on post
  ctx.fillStyle = '#4b3327'; ctx.fillRect(782, 545, 18, 125);
  fillRounded(ctx, 768, 532, 46, 18, 6, '#5a4030');
  ctx.save(); ctx.translate(790, 522); ctx.scale(variant ? -1 : 1, 1);
  ellipse(ctx, 0, 0, 46, 24, '#eef1ea', -0.12);
  ellipse(ctx, -5, -4, 38, 15, '#b9c4c9', -0.25);
  polygon(ctx, [[-38,2],[-78,-12],[-70,10],[-42,14]], '#8fa0aa');
  circle(ctx, 38, -24, 20, '#f7f7f0');
  polygon(ctx, [[54,-26],[88,-18],[54,-12]], '#f0a35e');
  circle(ctx, 43, -27, 4, '#17202e');
  line(ctx, -5, 20, -8, 38, '#d98a3c', 4); line(ctx, 12, 20, 16, 38, '#d98a3c', 4);
  ctx.restore();
}

export function paintHarbor(ctx, side) {
  const v = side === 1;
  ctx.fillStyle = verticalGradient(ctx, 0, 560, [[0, '#17294f'], [0.55, '#31506e'], [0.82, '#8a5a63'], [1, '#d98a63']]);
  ctx.fillRect(0, 0, 920, 560);
  starField(ctx, 4242, 360, 170);
  softGlow(ctx, 460, 520, 420, 'rgba(255,170,100,.65)', 0.45);
  circle(ctx, 455, 105, 38, '#f3d98b'); circle(ctx, 478, 96, 35, '#1d3156');
  firework(ctx, 170, 115, v ? ['#4fd1c5','#7d9be0','#b49ae0','#d9f4ff'] : ['#ff7a66','#f2c14e','#e9a7c5','#fff0bd'], 1.05);
  firework(ctx, 650, 150, ['#f2c14e','#e9a7c5','#8fd8d0'], 0.62);
  if (!v) {
    softGlow(ctx, 680, 95, 58, 'rgba(255,240,180,.95)', 0.85);
    ctx.save(); ctx.translate(680, 95);
    polygon(ctx, [[0,-34],[7,-7],[34,0],[7,7],[0,34],[-7,7],[-34,0],[-7,-7]], '#fff3c4');
    ctx.restore();
  }
  // far headland, houses and tiny windows
  polygon(ctx, [[0,520],[0,430],[130,390],[260,445],[360,520]], '#263d52');
  const random = seededRandom(88);
  for (let i = 0; i < 13; i++) {
    const x = 18 + i * 27, y = 455 - Math.sin(i) * 22 - random() * 18;
    ctx.fillStyle = ['#3d4d66','#55465e','#2f5a66'][i % 3]; ctx.fillRect(x, y, 34, 55);
    polygon(ctx, [[x-4,y],[x+17,y-20],[x+38,y]], '#26313f');
    for (const [dx, dy] of [[7,14],[20,14],[13,34]]) { ctx.fillStyle = '#ffd98a'; ctx.fillRect(x+dx, y+dy, 7, 10); }
  }
  lighthouse(ctx, v);
  tallShip(ctx, v);
  water(ctx, v);
  bunting(ctx, 35, 250, 350, 205, 55);
  bunting(ctx, 610, 220, 900, 285, 48);
  // lantern string; middle one changes shape/colour
  curve(ctx, [[80,300],[220,255],[360,300],[470,270]], '#2c2418', 3);
  for (let i = 0; i < 7; i++) {
    const x = 105 + i * 54, y = 292 - Math.sin(i / 6 * Math.PI) * 28;
    if (x === 267) continue;
    hangingLantern(ctx, x, y + 28, 0.55, ['#e26d5a','#f2c14e','#3d9b8f','#e9a7c5'][i % 4], true);
  }
  if (v) {
    softGlow(ctx, 320, 262, 62, 'rgba(120,220,205,.8)', 0.55);
    polygon(ctx, [[320,215],[355,262],[320,318],[285,262]], '#35b6a5');
    line(ctx, 285, 262, 355, 262, BRASS_LIGHT, 3); line(ctx, 320, 215, 320, 318, BRASS_LIGHT, 3);
  } else hangingLantern(ctx, 320, 262, 1.0, '#e26d5a', true);
  marketStall(ctx, v);
  dock(ctx, v);
  rowboatAndGull(ctx, v);
  // musicians silhouettes / festival crowd along dock
  for (const [x, c, hat] of [[455,'#7d3c4a','#f2c14e'],[500,'#245f68','#e26d5a'],[545,'#43548a','#3d9b8f']]) {
    circle(ctx, x, 548, 16, '#c98a6a');
    ellipse(ctx, x, 530, 28, 8, hat); fillRounded(ctx, x-15, 505, 30, 28, 5, hat);
    polygon(ctx, [[x-22,625],[x-14,565],[x+14,565],[x+24,625]], c);
    line(ctx, x-12, 580, x-42, 605, '#c98a6a', 8); line(ctx, x+12, 580, x+42, 598, '#c98a6a', 8);
  }
  ellipse(ctx, 500, 600, 38, 25, '#a86a3c', -0.35); circle(ctx, 500, 600, 12, '#4b2d22');
  line(ctx, 525, 582, 565, 548, '#6d4630', 7);
  captionPlate(ctx, 460, 782, '✦  THE HARBOR FESTIVAL  ✦');
  paperGrain(ctx, 1717, 650);
  vignette(ctx);
}
