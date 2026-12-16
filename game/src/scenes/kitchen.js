import {
  BRASS, BRASS_LIGHT, CREAM, bookRow, bottle, brassRing, captionPlate, cat,
  circle, curve, ellipse, fillRounded, flower, hangingLantern, leaf, line,
  owl, paperGrain, polygon, seededRandom, softGlow, verticalGradient,
  vignette, woodPlanks,
} from '../painting-primitives.js';

function stoneWall(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 0, 800, [[0, '#4b3a3d'], [0.55, '#5d443c'], [1, '#332723']]);
  ctx.fillRect(0, 0, 920, 800);
  const random = seededRandom(3003);
  for (let y = 18; y < 650; y += 54) {
    for (let x = (y % 108 ? -35 : 8); x < 940; x += 92) {
      fillRounded(ctx, x + 4, y, 84, 46, 10, ['#66504a','#5c4742','#70564b','#54403e'][Math.floor(random() * 4)]);
      ctx.strokeStyle = 'rgba(35,24,22,.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(x + 4, y, 84, 46, 10); ctx.stroke();
      for (let i = 0; i < 5; i++) circle(ctx, x + 12 + random() * 68, y + 8 + random() * 30, 1.6, 'rgba(240,210,180,.18)');
    }
  }
  // beams
  for (const y of [42, 92]) woodPlanks(ctx, 0, y, 920, 28, '#4b3024', '#2e1d17', 1);
  for (const x of [90, 300, 520, 740]) {
    ctx.save(); ctx.translate(x, 70); ctx.rotate(x % 2 ? 0.5 : -0.5);
    woodPlanks(ctx, -12, -55, 24, 120, '#543627', '#2e1d17', 3); ctx.restore();
  }
  // floor tiles
  polygon(ctx, [[0,800],[0,650],[920,650],[920,800]], '#3a2d2a');
  for (let x = -80; x < 1000; x += 92) {
    polygon(ctx, [[x,800],[x+46,650],[x+92,650],[x+70,800]], (x / 92) % 2 ? '#463632' : '#382a28');
  }
  for (const y of [685, 725, 770]) line(ctx, 0, y, 920, y, 'rgba(220,180,140,.16)', 2);
  ellipse(ctx, 480, 742, 300, 48, '#5d3040');
  ctx.beginPath(); ctx.ellipse(480, 742, 300, 48, 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(480, 742, 245, 34, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(240,207,122,.55)'; ctx.lineWidth = 2; ctx.stroke();
}

function archedWindow(ctx, variant) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(72, 285); ctx.lineTo(72, 160); ctx.bezierCurveTo(72, 70, 228, 70, 228, 160);
  ctx.lineTo(228, 285); ctx.closePath(); ctx.clip();
  ctx.fillStyle = verticalGradient(ctx, 60, 300, [[0, '#17294f'], [1, '#31506e']]);
  ctx.fillRect(60, 55, 185, 240);
  circle(ctx, 190, 112, 27, '#f3d98b'); circle(ctx, 205, 104, 24, '#1d3156');
  const stars = [[95,105],[125,145],[105,205],[150,95],[170,190],[205,235],[135,255],[90,260],[215,160],[155,225]];
  for (const [x, y] of (variant ? stars.slice(0, 5) : stars)) {
    softGlow(ctx, x, y, 18, 'rgba(220,240,255,.9)', 0.7);
    polygon(ctx, [[x,y-11],[x+3,y-3],[x+11,y],[x+3,y+3],[x,y+11],[x-3,y+3],[x-11,y],[x-3,y-3]], '#e8f4ff');
  }
  polygon(ctx, [[60,285],[105,225],[145,265],[185,215],[240,285]], '#1d3a42');
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(72, 285); ctx.lineTo(72, 160); ctx.bezierCurveTo(72, 70, 228, 70, 228, 160);
  ctx.lineTo(228, 285); ctx.closePath();
  ctx.strokeStyle = '#3a2820'; ctx.lineWidth = 16; ctx.stroke();
  ctx.strokeStyle = BRASS; ctx.lineWidth = 4; ctx.stroke();
  line(ctx, 150, 72, 150, 285, '#3a2820', 8);
  for (const y of [150, 220]) line(ctx, 72, y, 228, y, '#3a2820', 7);
  fillRounded(ctx, 55, 282, 190, 18, 5, '#4b3024');
  for (const x of [92, 135, 205]) {
    fillRounded(ctx, x - 18, 258, 36, 28, 5, '#a85f3d');
    for (let i = 0; i < 8; i++) leaf(ctx, x, 262, 34, -2.6 + i * 0.35, i % 2 ? '#2f8663' : '#48a06e');
  }
}

function shelves(ctx, variant) {
  for (const y of [285, 405]) {
    woodPlanks(ctx, 455, y, 420, 18, '#6d4630', '#3f281d', 1);
    for (const x of [490, 650, 835]) polygon(ctx, [[x,y+18],[x+28,y+18],[x,y+58]], '#3f281d');
  }
  const colors = ['#2f7f7a','#7d6bb0','#c65f4e','#d99a45','#3d7f9e','#5d8a4a'];
  [480, 515, 548].forEach((x, i) => bottle(ctx, x, 285, 82 + i * 9, colors[i]));
  bottle(ctx, 580, 285, 104, variant ? '#d94f70' : '#25a7a0', '#f4e3bb', true);
  [628, 665, 700, 742].forEach((x, i) => bottle(ctx, x, 285, 76 + (i % 3) * 13, colors[(i + 2) % 6], CREAM, i === 2));
  bookRow(ctx, 770, 285, 5, 91, 0.9);
  [478, 512, 548, 640, 675].forEach((x, i) => bottle(ctx, x, 405, 72 + (i % 2) * 16, colors[(i + 3) % 6]));
  // specimen jar difference
  softGlow(ctx, 720, 340, 72, 'rgba(110,220,200,.65)', 0.42);
  fillRounded(ctx, 682, 282, 76, 122, 18, 'rgba(150,215,210,.38)');
  ctx.strokeStyle = 'rgba(220,250,245,.8)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(682, 282, 76, 122, 18); ctx.stroke();
  fillRounded(ctx, 690, 268, 60, 18, 5, BRASS);
  if (variant) {
    // tiny sleeping dragon
    ellipse(ctx, 720, 365, 28, 17, '#7d6bb0');
    circle(ctx, 742, 345, 15, '#8f7cc0');
    polygon(ctx, [[705,350],[675,315],[700,312],[718,335]], '#5d4a86');
    polygon(ctx, [[748,332],[760,310],[765,338]], '#f2c14e');
    circle(ctx, 746, 343, 3, '#17202e');
    curve(ctx, [[695,372],[665,380],[660,350],[680,340]], '#7d6bb0', 7);
  } else {
    // glowing mushroom cluster
    for (const [x, y, s] of [[705,380,1],[735,388,.75],[720,350,.62]]) {
      fillRounded(ctx, x - 6*s, y - 34*s, 12*s, 38*s, 6, '#e8dcc4');
      ctx.beginPath(); ctx.ellipse(x, y - 36*s, 28*s, 17*s, 0, Math.PI, Math.PI*2);
      ctx.fillStyle = '#35b6a5'; ctx.fill();
      for (const dx of [-14, 0, 15]) circle(ctx, x + dx*s, y - 45*s, 4*s, '#d9fff4');
    }
  }
  for (let i = 0; i < 16; i++) circle(ctx, 692 + (i * 37) % 58, 300 + (i * 29) % 92, 2.5, 'rgba(220,255,250,.75)');
  // jars and scales of ingredients on right
  for (const [x, c] of [[792,'#d99a45'],[830,'#7d9b4a'],[862,'#c65f4e']]) {
    fillRounded(ctx, x - 20, 340, 40, 65, 8, c);
    fillRounded(ctx, x - 23, 330, 46, 14, 5, '#6d4630');
    fillRounded(ctx, x - 14, 365, 28, 22, 3, CREAM);
  }
}

function hearth(ctx, variant) {
  fillRounded(ctx, 55, 340, 255, 300, 18, '#4a3430');
  const random = seededRandom(55);
  for (let y = 355; y < 625; y += 42) for (let x = 68; x < 300; x += 58)
    fillRounded(ctx, x, y, 50, 34, 8, ['#5d4038','#68483d','#513830'][Math.floor(random()*3)]);
  ctx.beginPath();
  ctx.moveTo(92, 625); ctx.lineTo(92, 485); ctx.bezierCurveTo(92, 400, 258, 400, 258, 485);
  ctx.lineTo(258, 625); ctx.closePath(); ctx.fillStyle = '#20161a'; ctx.fill();
  ctx.strokeStyle = '#2e1d17'; ctx.lineWidth = 12; ctx.stroke();
  woodPlanks(ctx, 38, 322, 292, 26, '#6d4630', '#3f281d', 1);
  // mantel props
  for (const x of [82, 118, 275]) {
    fillRounded(ctx, x - 7, 272, 14, 52, 5, CREAM);
    softGlow(ctx, x, 262, 38, 'rgba(255,205,105,.9)', 0.65);
    ellipse(ctx, x, 262, 7, 15, '#ffcf6e');
  }
  owl(ctx, 205, 255, 0.72, 0);
  // logs and flame colour difference
  for (const [x, y, a] of [[145,590,.25],[190,600,-.15],[170,570,.05]]) {
    ctx.save(); ctx.translate(x,y); ctx.rotate(a);
    fillRounded(ctx, -58, -13, 116, 26, 13, '#4b2d22');
    circle(ctx, 58, 0, 13, '#c9a36c'); brassRing(ctx, 58, 0, 8, 2);
    ctx.restore();
  }
  const palette = variant ? ['#315fae','#35a7d9','#7ce8f0','#e6fbff'] : ['#b93a2e','#e86a2e','#f2a83e','#fff0ae'];
  softGlow(ctx, 175, 500, 150, variant ? 'rgba(70,170,255,.8)' : 'rgba(255,150,60,.85)', 0.62);
  for (let layer = 0; layer < 4; layer++) {
    const w = 82 - layer * 16, h = 145 - layer * 22;
    ctx.beginPath();
    ctx.moveTo(175 - w, 590);
    ctx.bezierCurveTo(130 - layer*4, 520, 160, 500, 145 + layer*8, 590 - h);
    ctx.bezierCurveTo(175, 520 - layer*8, 190, 470, 205 - layer*5, 590 - h + 35);
    ctx.bezierCurveTo(225, 520, 215, 560, 175 + w, 590);
    ctx.closePath(); ctx.fillStyle = palette[layer]; ctx.fill();
  }
  for (let i = 0; i < 34; i++) {
    const r = seededRandom(900+i);
    circle(ctx, 105 + r()*145, 405 + r()*170, 2 + r()*2.5, variant ? '#aeeaff' : '#ffd166');
  }
  // cauldron and spoon direction
  line(ctx, 175, 400, 175, 455, '#26313f', 5);
  ellipse(ctx, 245, 430, 72, 52, '#26313f');
  ellipse(ctx, 245, 392, 68, 18, '#17202e');
  ellipse(ctx, 245, 390, 58, 13, '#35a786');
  for (let i = 0; i < 18; i++) circle(ctx, 205 + (i*23)%82, 382 + (i*7)%14, 3 + i%4, 'rgba(180,255,225,.8)');
  ctx.save(); ctx.translate(245, 398); ctx.scale(variant ? -1 : 1, 1);
  line(ctx, 0, 0, 82, -72, '#8a6242', 10);
  ellipse(ctx, 92, -80, 24, 13, '#c9a36c', -0.7);
  ctx.restore();
  for (let i = 0; i < 5; i++)
    curve(ctx, [[215+i*16,375],[200+i*18,330],[240+i*12,300],[225+i*16,255]], 'rgba(220,245,240,.42)', 5);
}

function workTable(ctx, variant) {
  woodPlanks(ctx, 330, 585, 520, 30, '#7a5136', '#4b2d22', 2);
  for (const x of [360, 800]) { ctx.fillStyle = '#4b2d22'; ctx.fillRect(x, 610, 22, 135); }
  line(ctx, 360, 710, 822, 710, '#4b2d22', 12);
  // drawer state difference
  if (variant) {
    fillRounded(ctx, 482, 650, 166, 82, 7, '#2e1d17');
    polygon(ctx, [[492,690],[640,690],[672,735],[462,735]], '#8a6242');
    fillRounded(ctx, 455, 725, 225, 28, 6, '#6d4630');
    for (const x of [505, 550, 600]) bottle(ctx, x, 725, 48, ['#35a7a0','#d94f70','#f2c14e'][x % 3]);
    circle(ctx, 565, 739, 8, BRASS_LIGHT);
  } else {
    fillRounded(ctx, 482, 650, 166, 82, 7, '#6d4630');
    ctx.strokeStyle = BRASS; ctx.lineWidth = 3; ctx.strokeRect(496, 662, 138, 58);
    brassRing(ctx, 565, 691, 15, 4); circle(ctx, 565, 691, 5, BRASS_LIGHT);
  }
  // recipe book emblem
  ctx.save(); ctx.translate(485, 548); ctx.rotate(-0.04);
  polygon(ctx, [[-82,38],[0,18],[0,-48],[-82,-28]], '#f0dfbd');
  polygon(ctx, [[82,38],[0,18],[0,-48],[82,-28]], '#e4d0aa');
  polygon(ctx, [[-90,48],[0,28],[90,48],[82,38],[0,18],[-82,38]], '#6d3045');
  line(ctx, 0, -48, 0, 20, '#b49a72', 3);
  for (let i = 0; i < 6; i++) {
    line(ctx, -68, -18 + i*10, -14, -28 + i*10, 'rgba(90,65,50,.65)', 2);
    line(ctx, 16, -28 + i*10, 68, -18 + i*10, 'rgba(90,65,50,.5)', 2);
  }
  if (variant) {
    circle(ctx, 42, -8, 24, '#315fae'); circle(ctx, 52, -14, 20, '#e4d0aa');
    polygon(ctx, [[-8,18],[8,18],[4,72],[0,58],[-5,72]], '#35a7a0');
  } else {
    flower(ctx, 42, -8, 27, '#d94f70', '#f2c14e');
    polygon(ctx, [[-8,18],[8,18],[4,72],[0,58],[-5,72]], '#c84f45');
  }
  ctx.restore();
  // balance tilt difference
  const tilt = variant ? 0.22 : -0.05;
  line(ctx, 700, 590, 700, 455, BRASS, 8);
  ellipse(ctx, 700, 592, 48, 10, '#7c551f');
  circle(ctx, 700, 448, 13, BRASS_LIGHT);
  const leftY = 462 + Math.sin(tilt) * -92, rightY = 462 + Math.sin(tilt) * 92;
  line(ctx, 608, leftY, 792, rightY, BRASS_LIGHT, 6);
  for (const [x, y, load] of [[608,leftY,'herbs'],[792,rightY,'gems']]) {
    line(ctx, x, y, x - 38, y + 58, '#7c551f', 3);
    line(ctx, x, y, x + 38, y + 58, '#7c551f', 3);
    ctx.beginPath(); ctx.ellipse(x, y + 60, 46, 15, 0, 0, Math.PI); ctx.fillStyle = BRASS; ctx.fill();
    if (load === 'herbs') for (let i=0;i<10;i++) leaf(ctx, x-25+i*5, y+58, 30, -2.4+i*.25, i%2?'#2f8663':'#48a06e');
    else for (const [dx,c] of [[-24,'#d94f70'],[0,'#35b6c9'],[24,'#f2c14e']])
      polygon(ctx, [[x+dx,y+28],[x+dx+15,y+48],[x+dx,y+62],[x+dx-15,y+48]], c);
  }
  // mortar herbs difference, centred exactly on hotspot
  ellipse(ctx, 365, 650, 58, 28, '#4d4a55');
  ellipse(ctx, 365, 632, 58, 18, '#68636f');
  ellipse(ctx, 365, 630, 46, 12, '#332f3a');
  if (!variant) {
    softGlow(ctx, 365, 618, 58, 'rgba(80,255,190,.8)', 0.6);
    for (let i = 0; i < 14; i++) leaf(ctx, 365, 630, 42, -2.8 + i * 0.22, i % 2 ? '#35c795' : '#7ce8b0');
    for (const [x,y] of [[338,600],[365,588],[392,604]]) circle(ctx, x, y, 5, '#d9fff0');
  }
  ctx.save(); ctx.translate(405, 610); ctx.rotate(0.7);
  fillRounded(ctx, -9, -55, 18, 78, 9, '#8d8794'); ctx.restore();
  // table clutter
  for (const [x,c] of [[345,'#c65f4e'],[590,'#2f7f7a'],[825,'#7d6bb0']]) bottle(ctx, x, 588, 66, c);
  for (let i = 0; i < 7; i++) circle(ctx, 400 + i*18, 578 + (i%2)*8, 9, ['#e58a3c','#c84f45','#7d9b4a'][i%3]);
  bookRow(ctx, 760, 588, 4, 17, 0.75);
}

export function paintKitchen(ctx, side) {
  const v = side === 1;
  stoneWall(ctx);
  archedWindow(ctx, v);
  // hanging herbs, garlic, pans and lanterns
  for (const x of [285, 455, 650]) {
    line(ctx, x, 92, x, 145, '#3a2a20', 3);
    for (let i = 0; i < 16; i++) leaf(ctx, x, 150, 52, 0.5 + i * 0.14, i % 2 ? '#3d6f4a' : '#5d8a4a');
    fillRounded(ctx, x - 12, 138, 24, 16, 4, '#c9a36c');
  }
  if (!v) {
    line(ctx, 365, 92, 365, 128, '#3a2a20', 3);
    for (let i = 0; i < 20; i++) leaf(ctx, 365, 132, 68, 0.35 + i * 0.13, i % 3 ? '#2f8663' : '#7d9b4a');
    for (const [x,y] of [[338,180],[365,195],[392,178]]) flower(ctx, x, y, 12, '#b49ae0', '#f2c14e');
    fillRounded(ctx, 350, 122, 30, 18, 4, '#c84f45');
  }
  for (let i = 0; i < 7; i++) {
    const x = 520 + (i % 2) * 22, y = 125 + i * 22;
    ellipse(ctx, x, y, 15, 19, '#e8dcc4');
    line(ctx, x, y - 18, x, y + 16, 'rgba(150,120,90,.6)', 2);
  }
  hangingLantern(ctx, 455, 205, 0.95, '#f2c14e', true);
  hangingLantern(ctx, 875, 285, 0.75, '#e26d5a', true);
  if (!v) {
    line(ctx, 805, 105, 805, 145, '#26313f', 7);
    circle(ctx, 805, 190, 48, '#8a4f32'); circle(ctx, 805, 190, 39, '#c47a48');
    circle(ctx, 805, 190, 27, '#a8623a');
    ctx.beginPath(); ctx.arc(805,190,39,Math.PI*1.05,Math.PI*1.55);
    ctx.strokeStyle = 'rgba(255,220,180,.75)'; ctx.lineWidth = 6; ctx.stroke();
  }
  shelves(ctx, v);
  hearth(ctx, v);
  // recipe cards and chalk menu
  fillRounded(ctx, 330, 300, 112, 150, 8, '#263b3a');
  ctx.strokeStyle = BRASS; ctx.lineWidth = 4; ctx.strokeRect(338, 308, 96, 134);
  ctx.fillStyle = CREAM; ctx.font = '700 17px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('TONIGHT', 386, 335);
  ctx.font = '15px Georgia, serif';
  ['moon soup','ember pie','star tea','owl biscuits'].forEach((s,i) => ctx.fillText(s, 386, 368 + i*24));
  for (let i = 0; i < 5; i++) {
    ctx.save(); ctx.translate(300 + i*34, 500 + (i%2)*18); ctx.rotate(-0.12 + i*0.06);
    fillRounded(ctx, -24, -32, 48, 64, 4, '#e8d7b2');
    for (let j=0;j<5;j++) line(ctx, -16, -12+j*10, 16, -12+j*10, 'rgba(100,75,55,.65)', 2);
    flower(ctx, 0, -22, 8, '#c65f4e', '#f2c14e'); ctx.restore();
  }
  workTable(ctx, v);
  cat(ctx, 205, 720, 0.9, '#4a3348', '#f2c14e', 1);
  if (!v) {
    ctx.save(); ctx.translate(825, 702);
    ellipse(ctx, 0, 8, 42, 24, '#8d8794');
    circle(ctx, 38, -2, 19, '#a39daa');
    circle(ctx, 28, -24, 13, '#8d8794'); circle(ctx, 28, -24, 7, '#d5a3a8');
    polygon(ctx, [[52,-4],[78,3],[52,10]], '#b8b0bd');
    circle(ctx, 44, -6, 4, '#17202e'); circle(ctx, 76, 3, 4, '#d58a91');
    curve(ctx, [[-38,8],[-82,0],[-88,-34],[-62,-42]], '#c98a91', 5);
    brassRing(ctx, -5, 4, 16, 4);
    line(ctx, -5, -12, -5, -34, BRASS, 5); brassRing(ctx, -5, -42, 10, 4);
    for (const x of [-24, 24]) { circle(ctx, x, 34, 11, '#26313f'); circle(ctx, x, 34, 5, BRASS_LIGHT); }
    ctx.restore();
  }
  captionPlate(ctx, 460, 782, "✦  THE ALCHEMIST'S KITCHEN  ✦");
  paperGrain(ctx, 6060, 750);
  vignette(ctx);
}
