import {
  BRASS, BRASS_LIGHT, CREAM, bookRow, brassRing, captionPlate, cat, circle,
  curve, ellipse, fillRounded, flower, framedPicture, gear, hangingLantern,
  leaf, line, owl, paperGrain, polygon, seededRandom, softGlow, starField,
  verticalGradient, vignette, woodPlanks,
} from '../painting-primitives.js';

function hall(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 0, 800, [[0, '#252844'], [0.5, '#3b3658'], [1, '#211d33']]);
  ctx.fillRect(0, 0, 920, 800);
  // panelled walls
  for (let x = 18; x < 920; x += 112) {
    fillRounded(ctx, x, 150, 92, 470, 8, x % 224 ? '#403a61' : '#383254');
    ctx.strokeStyle = 'rgba(240,207,122,.28)'; ctx.lineWidth = 2;
    ctx.strokeRect(x + 10, 165, 72, 440);
    for (let y = 190; y < 600; y += 54) {
      ctx.save(); ctx.translate(x + 46, y); ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = 'rgba(220,200,255,.13)'; ctx.strokeRect(-13, -13, 26, 26); ctx.restore();
    }
  }
  // skylight
  ctx.save();
  ctx.beginPath(); ctx.ellipse(460, 92, 355, 82, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = verticalGradient(ctx, 0, 190, [[0, '#101c3d'], [1, '#2b4470']]);
  ctx.fillRect(80, 0, 760, 190);
  starField(ctx, 999, 180, 150);
  circle(ctx, 690, 72, 34, '#f3d98b'); circle(ctx, 712, 64, 31, '#18284a');
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(460, 92, 355, 82, 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#7c551f'; ctx.lineWidth = 14; ctx.stroke();
  ctx.strokeStyle = BRASS_LIGHT; ctx.lineWidth = 5; ctx.stroke();
  for (let i = -5; i <= 5; i++) {
    ctx.beginPath(); ctx.ellipse(460, 92, Math.abs(i) * 62 + 20, 82, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(180,210,240,.28)'; ctx.lineWidth = 2; ctx.stroke();
  }
  line(ctx, 105, 92, 815, 92, 'rgba(180,210,240,.35)', 3);
  // cornice and columns
  ctx.fillStyle = '#2b2745'; ctx.fillRect(0, 138, 920, 28);
  for (let x = 12; x < 920; x += 38) { circle(ctx, x, 152, 7, BRASS); circle(ctx, x, 152, 3, BRASS_LIGHT); }
  for (const x of [270, 650]) {
    ctx.fillStyle = verticalGradient(ctx, 160, 680, [[0, '#8d84ad'], [0.5, '#655d86'], [1, '#443d63']]);
    ctx.fillRect(x - 28, 175, 56, 485);
    for (let dx = -18; dx <= 18; dx += 9) line(ctx, x + dx, 190, x + dx, 650, 'rgba(35,30,60,.35)', 3);
    fillRounded(ctx, x - 45, 158, 90, 34, 7, BRASS);
    fillRounded(ctx, x - 48, 650, 96, 34, 7, '#554b78');
    for (let i = 0; i < 7; i++) leaf(ctx, x - 36 + i * 12, 188, 30, 1.1 + i * 0.12, '#c9973f');
  }
  // checker marble floor
  polygon(ctx, [[0,800],[0,635],[920,635],[920,800]], '#29243f');
  for (let row = 0; row < 5; row++) {
    const y0 = 635 + row * 30 + row * row * 2, y1 = 635 + (row + 1) * 30 + (row + 1) ** 2 * 2;
    for (let i = -1; i < 11; i++) {
      const spread = row * 18;
      polygon(ctx, [[i*92-spread,y0],[(i+1)*92-spread,y0],[(i+1)*92-spread-18,y1],[i*92-spread-18,y1]],
        (i + row) % 2 ? '#4a4268' : '#d8cdb8');
    }
  }
  ctx.fillStyle = 'rgba(35,28,60,.28)'; ctx.fillRect(0, 635, 920, 165);
}

function comet(ctx) {
  softGlow(ctx, 365, 82, 75, 'rgba(150,230,255,.9)', 0.75);
  for (let i = 0; i < 22; i++) {
    const spread = (i - 11) * 3;
    curve(ctx, [[365,82],[300,92+spread*.4],[245,105+spread],[190,122+spread*1.4]],
      i % 3 ? 'rgba(140,220,255,.55)' : 'rgba(255,240,190,.7)', 2.5);
  }
  circle(ctx, 370, 82, 17, '#e6fbff'); circle(ctx, 370, 82, 9, '#8fd8f0');
}

function orrery(ctx, variant) {
  softGlow(ctx, 475, 225, 180, 'rgba(240,200,110,.55)', 0.38);
  line(ctx, 475, 390, 475, 285, '#7c551f', 9);
  ellipse(ctx, 475, 395, 72, 15, '#55411e');
  gear(ctx, 475, 365, 34, 12, BRASS, 0.2);
  for (const [rx, ry, tilt] of [[72,28,-.18],[125,48,.12],[182,68,-.08],[235,86,.16]]) {
    ctx.beginPath(); ctx.ellipse(475, 225, rx, ry, tilt, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(240,207,122,.72)'; ctx.lineWidth = 3; ctx.stroke();
  }
  softGlow(ctx, 475, 225, 82, 'rgba(255,205,90,.95)', 0.75);
  circle(ctx, 475, 225, 34, '#e9a83e');
  ctx.save(); ctx.translate(475,225);
  for (let i=0;i<16;i++){ ctx.rotate(Math.PI/8); polygon(ctx, [[0,-28],[6,-34],[0,-52],[-6,-34]], '#f2c14e'); }
  ctx.restore();
  circle(ctx, 475, 225, 25, '#ffd166');
  const planets = [[405,205,13,'#35b6a5'],[565,255,17,'#3d7fca'],[330,260,15,'#c65f4e'],[650,190,13,'#7d9b4a'],[405,300,11,'#b49ae0']];
  for (const [x,y,r,c] of planets) {
    line(ctx, 475, 225, x, y, 'rgba(201,151,63,.65)', 3);
    circle(ctx, x, y, r, c);
    ctx.save(); ctx.globalAlpha=.35; ellipse(ctx, x-r*.35, y-r*.3, r*.35, r*.55, '#fff'); ctx.restore();
  }
  // Saturn colour difference, rings included in hotspot
  line(ctx, 475, 225, 475, 208, BRASS, 3);
  ctx.save(); ctx.translate(475, 208); ctx.rotate(-0.18);
  ctx.beginPath(); ctx.ellipse(0, 8, 68, 17, 0, 0, Math.PI * 2);
  ctx.strokeStyle = variant ? '#8fd8d0' : '#f0cf7a'; ctx.lineWidth = 8; ctx.stroke();
  circle(ctx, 0, 0, 31, variant ? '#35a7c9' : '#d99a45');
  ctx.save(); ctx.beginPath(); ctx.arc(0,0,31,0,Math.PI*2); ctx.clip();
  for (const [y,c] of [[-18,'rgba(255,255,255,.35)'],[-4,'rgba(70,45,30,.28)'],[10,'rgba(255,255,255,.3)'],[22,'rgba(70,45,30,.22)']]) {
    ctx.fillStyle=c; ctx.fillRect(-32,y,64,8);
  }
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(0, 8, 68, 17, 0, 0, Math.PI);
  ctx.strokeStyle = variant ? '#b8f0e8' : '#ffe1a0'; ctx.lineWidth = 6; ctx.stroke();
  ctx.restore();
}

function paintings(ctx, variant) {
  framedPicture(ctx, 58, 218, 174, 218, (x,y,w,h) => {
    ctx.fillStyle = verticalGradient(ctx,y,y+h,[[0,'#1d3a52'],[1,'#2f5a52']]); ctx.fillRect(x,y,w,h);
    starField(ctx, 1212, y+120, 35);
    circle(ctx, x+132, y+45, 24, '#f3d98b'); circle(ctx, x+148, y+38, 21, '#21445a');
    for (let i=0;i<8;i++) polygon(ctx, [[x+i*24,y+h],[x+18+i*24,y+95+(i%3)*22],[x+42+i*24,y+h]], '#17352f');
    line(ctx, x+18, y+170, x+155, y+158, '#4b3024', 9);
    owl(ctx, x+87, y+112, 1.0, 0);
    if (!variant) {
      ellipse(ctx, x+87, y+38, 48, 10, '#315fae');
      fillRounded(ctx, x+58, y-2, 58, 46, 7, '#3d5f9e');
      ctx.fillStyle = '#f2c14e'; ctx.fillRect(x+58, y+34, 58, 9);
      flower(ctx, x+87, y+16, 13, '#f2c14e', '#c84f45');
    }
  });
  framedPicture(ctx, 82, 465, 128, 92, (x,y,w,h) => {
    ctx.fillStyle = '#31506e'; ctx.fillRect(x,y,w,h);
    circle(ctx,x+92,y+28,17,'#f3d98b');
    for(let i=0;i<24;i++) curve(ctx, [[x+i*6,y+62+(i%4)*6],[x+15+i*6,y+55],[x+28+i*6,y+70],[x+42+i*6,y+62]], 'rgba(150,220,235,.7)',2);
    polygon(ctx, [[x+35,y+68],[x+95,y+68],[x+82,y+84],[x+48,y+84]], '#5a3828');
    line(ctx,x+65,y+68,x+65,y+18,'#3a2a20',4);
    polygon(ctx, [[x+68,y+20],[x+68,y+58],[x+98,y+58]], CREAM);
  });
  // tapestry and crest difference
  line(ctx, 720, 190, 882, 190, BRASS, 7);
  ctx.fillStyle = '#5d304d'; ctx.fillRect(728, 198, 146, 235);
  ctx.strokeStyle = BRASS_LIGHT; ctx.lineWidth = 4; ctx.strokeRect(738, 208, 126, 215);
  for (let y=222;y<420;y+=28) for (let x=752;x<860;x+=28) {
    ctx.save(); ctx.translate(x,y); ctx.rotate(Math.PI/4);
    ctx.strokeStyle='rgba(240,207,122,.35)'; ctx.strokeRect(-8,-8,16,16); ctx.restore();
  }
  if (variant) {
    circle(ctx, 800, 288, 42, '#2f7f7a');
    ctx.save(); ctx.translate(800,288);
    for(let i=0;i<8;i++){ctx.rotate(Math.PI/4); polygon(ctx, [[0,-8],[8,-14],[0,-38],[-8,-14]], '#f2c14e');}
    ctx.restore(); circle(ctx,800,288,13,'#fff0bd');
  } else {
    circle(ctx, 800, 288, 44, '#31506e');
    circle(ctx, 790, 288, 30, '#f3d98b'); circle(ctx, 808, 280, 27, '#31506e');
    for (const [x,y] of [[822,260],[835,292],[818,318]]) flower(ctx,x,y,9,'#f2c14e','#fff0bd');
  }
  for (let x=735;x<=868;x+=15) { line(ctx,x,433,x,465,BRASS,3); circle(ctx,x,470,5,BRASS_LIGHT); }
}

function sconces(ctx, variant) {
  for (const [x, lit] of [[300, !variant], [650, true]]) {
    // left flame is the difference; right fixture carries tassel separately
    fillRounded(ctx, x - 10, 330, 20, 72, 7, BRASS);
    curve(ctx, [[x,365],[x+(x<460?38:-38),350],[x+(x<460?42:-42),315],[x+(x<460?30:-30),300]], BRASS, 7);
    const cx = x + (x < 460 ? 0 : 0);
    fillRounded(ctx, cx - 9, 292, 18, 58, 6, CREAM);
    if (lit) {
      softGlow(ctx, cx, 278, 62, 'rgba(255,205,105,.95)', 0.75);
      ellipse(ctx, cx, 278, 11, 24, '#ffcf6e');
      ellipse(ctx, cx, 286, 6, 14, '#fff3c4');
    } else {
      curve(ctx, [[cx,292],[cx+12,268],[cx-8,248],[cx+8,225]], 'rgba(200,205,220,.55)', 4);
    }
  }
  if (!variant) {
    line(ctx, 650, 300, 650, 345, BRASS_LIGHT, 5);
    circle(ctx, 650, 350, 13, BRASS);
    for (let i=-6;i<=6;i++) curve(ctx, [[650,358],[650+i*3,385],[650+i*5,405],[650+i*6,430]], i%2?'#f0cf7a':'#c9973f', 3.5);
    fillRounded(ctx, 632, 342, 36, 20, 7, '#7d3c4a');
  }
  hangingLantern(ctx, 460, 300, 0.72, '#b49ae0', true);
}

function displayCase(ctx, x, y, painter) {
  woodPlanks(ctx, x-82, y+72, 164, 72, '#4b3024', '#2e1d17', 3);
  fillRounded(ctx, x-90, y+62, 180, 18, 5, BRASS);
  painter();
  ctx.fillStyle = 'rgba(170,220,235,.13)'; ctx.fillRect(x-78, y-82, 156, 150);
  ctx.strokeStyle = 'rgba(210,240,250,.75)'; ctx.lineWidth = 3; ctx.strokeRect(x-78, y-82, 156, 150);
  line(ctx, x-58, y+58, x-18, y-72, 'rgba(255,255,255,.28)', 10);
  line(ctx, x+8, y+58, x+38, y-72, 'rgba(255,255,255,.16)', 6);
  fillRounded(ctx, x-86, y-92, 172, 14, 5, BRASS);
  captionPlate(ctx, x, y+112, x < 460 ? 'No. 7' : 'No. 12');
}

function griffin(ctx, variant) {
  fillRounded(ctx, 390, 600, 170, 82, 8, '#554b78');
  fillRounded(ctx, 378, 582, 194, 24, 6, '#8d84ad');
  ctx.strokeStyle = BRASS; ctx.lineWidth = 3; ctx.strokeRect(405, 615, 140, 50);
  captionPlate(ctx, 475, 640, 'THE GRIFFIN');
  const stone = '#9a92b5', shade = '#6f6591', light = '#c9c0dd';
  // wings
  for (const dir of [-1,1]) {
    for (let i=0;i<9;i++) {
      ctx.save(); ctx.translate(475,470); ctx.scale(dir,1); ctx.rotate(-0.25-i*0.11);
      ellipse(ctx, 82, -i*5, 82-i*4, 15, i%2?shade:stone, -0.12);
      ctx.restore();
    }
  }
  ellipse(ctx, 475, 520, 58, 72, stone);
  ellipse(ctx, 475, 535, 38, 52, light);
  for (let row=0;row<5;row++) for(let i=-2;i<=2;i++) {
    ctx.beginPath(); ctx.arc(475+i*15,500+row*17,9,0.1*Math.PI,0.9*Math.PI);
    ctx.strokeStyle=shade; ctx.lineWidth=2; ctx.stroke();
  }
  circle(ctx, 475, 425, 44, '#d8d0ea');
  brassRing(ctx, 475, 425, 44, 3);
  polygon(ctx, [[446,402],[424,354],[466,380]], '#554b78');
  polygon(ctx, [[504,402],[526,354],[484,380]], '#554b78');
  circle(ctx, 458, 420, 9, '#fff3d6'); circle(ctx, 492, 420, 9, '#fff3d6');
  circle(ctx, 458, 420, 5, '#2b2745'); circle(ctx, 492, 420, 5, '#2b2745');
  polygon(ctx, [[454,436],[496,436],[475,478]], '#e0a83e');
  line(ctx, 454, 436, 496, 436, '#7c551f', 3);
  for (const dir of [-1,1]) {
    curve(ctx, [[475+dir*38,500],[475+dir*78,530],[475+dir*70,575],[475+dir*48,592]], stone, 24);
    for(let i=0;i<3;i++) line(ctx,475+dir*(35+i*12),592,475+dir*(28+i*15),610,BRASS,5);
  }
  curve(ctx, [[530,555],[600,560],[610,500],[575,478]], shade, 13);
  flower(ctx, 575, 478, 16, stone, BRASS_LIGHT);
  // held object difference at chest
  if (variant) {
    brassRing(ctx, 475, 512, 34, 6);
    line(ctx, 475, 512, 475, 478, BRASS, 5);
    line(ctx, 475, 512, 502, 525, BRASS, 5);
    circle(ctx, 475, 512, 8, BRASS_LIGHT);
    fillRounded(ctx, 462, 452, 26, 18, 5, BRASS);
  } else {
    softGlow(ctx, 475, 512, 70, 'rgba(90,220,220,.8)', 0.6);
    polygon(ctx, [[475,462],[512,512],[475,568],[438,512]], '#25a7c9');
    polygon(ctx, [[475,462],[512,512],[475,512]], '#7ce8f0');
    polygon(ctx, [[475,512],[438,512],[475,568]], '#1d7f9e');
    line(ctx,438,512,512,512,'rgba(255,255,255,.8)',3);
  }
}

export function paintMuseum(ctx, side) {
  const v = side === 1;
  hall(ctx);
  if (!v) comet(ctx);
  orrery(ctx, v);
  paintings(ctx, v);
  sconces(ctx, v);
  // staircase hints and bookcase depth
  for (let i=0;i<7;i++) {
    fillRounded(ctx, 18+i*18, 650-i*22, 150-i*10, 20, 4, i%2?'#554b78':'#655d86');
  }
  curve(ctx, [[28,635],[80,560],[135,520],[185,500]], BRASS, 7);
  for(let i=0;i<8;i++) line(ctx,35+i*20,625-i*17,35+i*20,670-i*15,BRASS,4);
  fillRounded(ctx, 790, 455, 112, 180, 7, '#33264a');
  for (const y of [515,575,630]) { woodPlanks(ctx,798,y,96,12,'#6d4630','#3f281d',1); bookRow(ctx,805,y,5,y,0.72); }
  displayCase(ctx, 205, 548, () => {
    if (v) {
      // brass telescope
      ctx.save(); ctx.translate(205,535); ctx.rotate(-0.55);
      fillRounded(ctx,-72,-15,145,30,14,BRASS);
      fillRounded(ctx,55,-20,28,40,8,'#7c551f');
      circle(ctx,82,0,15,'#35b6c9'); circle(ctx,-76,0,10,'#26313f');
      for(const x of [-35,5,42]) { ctx.fillStyle='#7c551f'; ctx.fillRect(x,-18,9,36); }
      ctx.restore();
      line(ctx,205,555,165,625,'#4b3024',7); line(ctx,205,555,245,625,'#4b3024',7); line(ctx,205,555,205,625,'#4b3024',6);
    } else {
      // jewelled egg on stand
      softGlow(ctx,205,535,85,'rgba(240,190,100,.7)',0.5);
      ellipse(ctx,205,530,48,68,'#315fae');
      for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; circle(ctx,205+Math.cos(a)*34,530+Math.sin(a)*50,6,i%2?'#f2c14e':'#e9a7c5'); }
      flower(ctx,205,530,28,'#f2c14e','#d94f70');
      line(ctx,205,598,205,625,BRASS,7); ellipse(ctx,205,628,42,9,BRASS);
    }
  });
  displayCase(ctx, 740, 542, () => {
    const crystals = v ? [[700,555,'#35b6c9'],[780,555,'#b49ae0']] :
      [[685,560,'#35b6c9'],[725,525,'#e9a7c5'],[765,560,'#7ce8b0'],[800,520,'#f2c14e']];
    for (const [x,y,c] of crystals) {
      softGlow(ctx,x,y,58,'rgba(150,220,255,.75)',0.5);
      polygon(ctx, [[x,y-62],[x+26,y-8],[x+14,y+55],[x-18,y+55],[x-28,y-8]], c);
      polygon(ctx, [[x,y-62],[x+26,y-8],[x,y+55]], 'rgba(255,255,255,.38)');
      line(ctx,x-28,y-8,x+26,y-8,'rgba(255,255,255,.75)',3);
    }
    ellipse(ctx,740,625,72,13,'#33264a');
  });
  griffin(ctx, v);
  // velvet rope colour difference (left span)
  for (const x of [235,455,675,865]) {
    line(ctx,x,700,x,625,BRASS,7); circle(ctx,x,618,13,BRASS_LIGHT); ellipse(ctx,x,705,28,8,'#7c551f');
  }
  curve(ctx, [[235,628],[300,675],[390,675],[455,628]], v ? '#2f7f7a' : '#a8324d', 13);
  curve(ctx, [[455,628],[520,675],[610,675],[675,628]], '#a8324d', 13);
  curve(ctx, [[675,628],[735,672],[810,672],[865,628]], '#a8324d', 13);
  // floor star point count
  ctx.save(); ctx.translate(500,728); ctx.scale(1,0.48);
  const points = v ? 6 : 8;
  ctx.beginPath();
  for(let i=0;i<points*2;i++){
    const a=i/(points*2)*Math.PI*2-Math.PI/2, r=i%2?34:78;
    const x=Math.cos(a)*r,y=Math.sin(a)*r; i?ctx.lineTo(x,y):ctx.moveTo(x,y);
  }
  ctx.closePath(); ctx.fillStyle=BRASS; ctx.fill();
  ctx.strokeStyle=BRASS_LIGHT; ctx.lineWidth=4; ctx.stroke();
  circle(ctx,0,0,22,'#554b78'); flower(ctx,0,0,17,'#f0cf7a','#7d3c4a');
  ctx.restore();
  // bench and magnifier
  woodPlanks(ctx,735,705,170,20,'#6d4630','#3f281d',1);
  for(const x of [760,875]){ctx.fillStyle='#3f281d';ctx.fillRect(x,722,16,48);}
  fillRounded(ctx,745,682,150,26,12,'#5d304d');
  if (!v) {
    ctx.save(); ctx.translate(820,688); ctx.rotate(-0.25);
    circle(ctx,0,0,34,'rgba(180,230,245,.35)');
    brassRing(ctx,0,0,36,7);
    line(ctx,28,25,78,58,'#4b3024',13);
    line(ctx,-18,-18,8,-28,'rgba(255,255,255,.8)',6);
    ctx.restore();
  }
  cat(ctx, 120, 735, 0.78, '#2b2745', '#b49ae0', 1);
  captionPlate(ctx, 460, 782, '✦  THE MOONLIT MUSEUM HALL  ✦');
  paperGrain(ctx, 8080, 700);
  vignette(ctx);
}
