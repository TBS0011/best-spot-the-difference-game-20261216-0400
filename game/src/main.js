import { ROOMS, differenceAt } from './difference-data.js';
import { SCENE_H, SCENE_W } from './painting-primitives.js';
import { isMuted, loadProgress, playSound, saveProgress, setMuted } from './sound-and-save.js';
import { paintGreenhouse } from './scenes/greenhouse.js';
import { paintHarbor } from './scenes/harbor.js';
import { paintKitchen } from './scenes/kitchen.js';
import { paintMuseum } from './scenes/museum.js';

const PAINTERS = [paintGreenhouse, paintHarbor, paintKitchen, paintMuseum];
const TIME_LIMIT = 300;
const $ = id => document.getElementById(id);
const canvases = [$('canvas-a'), $('canvas-b')];
const contexts = canvases.map(canvas => canvas.getContext('2d'));
const progress = loadProgress();
setMuted(progress.muted);

const state = {
  roomIndex: 0,
  found: new Set(),
  foundOrder: [],
  score: 0,
  combo: 0,
  bestCombo: 0,
  misses: 0,
  hints: 3,
  hintsUsed: 0,
  elapsed: 0,
  running: true,
  finished: false,
  hintId: null,
  hintUntil: 0,
  missMark: null,
  popId: null,
  popStarted: 0,
  camera: { zoom: 1, x: 0, y: 0 },
  reticle: { x: SCENE_W / 2, y: SCENE_H / 2, visible: false, side: 0 },
  lastTick: performance.now(),
};

let sceneLayers = [];

function room() { return ROOMS[state.roomIndex]; }

function renderSceneLayer(index, side) {
  const canvas = document.createElement('canvas');
  canvas.width = SCENE_W;
  canvas.height = SCENE_H;
  PAINTERS[index](canvas.getContext('2d'), side);
  return canvas;
}

function clampCamera() {
  const { camera } = state;
  camera.zoom = Math.min(2.4, Math.max(1, camera.zoom));
  const maxX = SCENE_W * (camera.zoom - 1) / 2;
  const maxY = SCENE_H * (camera.zoom - 1) / 2;
  camera.x = Math.min(maxX, Math.max(-maxX, camera.x));
  camera.y = Math.min(maxY, Math.max(-maxY, camera.y));
  if (camera.zoom === 1) { camera.x = 0; camera.y = 0; }
  $('zoom-value').textContent = `${Math.round(camera.zoom * 100)}%`;
}

function applyCamera(ctx) {
  const { zoom, x, y } = state.camera;
  ctx.translate(SCENE_W / 2 + x, SCENE_H / 2 + y);
  ctx.scale(zoom, zoom);
  ctx.translate(-SCENE_W / 2, -SCENE_H / 2);
}

function drawFoundMarker(ctx, item, index, now) {
  const age = item.id === state.popId ? Math.min(1, (now - state.popStarted) / 420) : 1;
  const pop = 1 + Math.sin(age * Math.PI) * 0.16;
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.scale(pop, pop);
  ctx.beginPath();
  ctx.ellipse(0, 0, item.rx * 0.82, item.ry * 0.82, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(53,199,178,.10)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(10,20,28,.9)';
  ctx.lineWidth = 9;
  ctx.stroke();
  ctx.strokeStyle = '#f0cf7a';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.ellipse(0, 0, item.rx * 0.9, item.ry * 0.9, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(124,232,207,.9)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.setLineDash([]);
  const bx = item.rx * 0.62, by = -item.ry * 0.68;
  ctx.beginPath(); ctx.arc(bx, by, 19, 0, Math.PI * 2);
  ctx.fillStyle = '#35c7b2'; ctx.fill();
  ctx.strokeStyle = '#eafff8'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#10251f';
  ctx.font = '800 17px Arial, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(String(index + 1), bx, by + 1);
  ctx.restore();
}

function drawHint(ctx, now) {
  if (!state.hintId || now > state.hintUntil) return;
  const item = room().differences.find(d => d.id === state.hintId);
  if (!item || state.found.has(item.id)) return;
  const pulse = 1 + Math.sin(now / 150) * 0.08;
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.scale(pulse, pulse);
  ctx.beginPath();
  ctx.ellipse(0, 0, item.rx + 34, item.ry + 34, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(240,207,122,.13)';
  ctx.fill();
  ctx.setLineDash([14, 10]);
  ctx.strokeStyle = '#f0cf7a';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#f0cf7a';
  ctx.font = '800 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('✦', 0, -item.ry - 48);
  ctx.restore();
}

function drawMiss(ctx, side, now) {
  const miss = state.missMark;
  if (!miss || miss.side !== side || now - miss.at > 650) return;
  const t = (now - miss.at) / 650;
  ctx.save();
  ctx.globalAlpha = 1 - t;
  ctx.translate(miss.x, miss.y);
  ctx.strokeStyle = '#ff7a66';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  const r = 20 + t * 12;
  ctx.beginPath();
  ctx.moveTo(-r, -r); ctx.lineTo(r, r);
  ctx.moveTo(r, -r); ctx.lineTo(-r, r);
  ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r + 12, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

function drawReticle(ctx, side) {
  if (!state.reticle.visible || state.reticle.side !== side) return;
  const { x, y } = state.reticle;
  ctx.save();
  ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, 28, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#35c7b2';
  for (const [x1,y1,x2,y2] of [[x-42,y,x-14,y],[x+14,y,x+42,y],[x,y-42,x,y-14],[x,y+14,x,y+42]]) {
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
  }
  ctx.restore();
}

function draw(now = performance.now()) {
  contexts.forEach((ctx, side) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, SCENE_W, SCENE_H);
    ctx.save();
    applyCamera(ctx);
    ctx.drawImage(sceneLayers[side], 0, 0);
    state.foundOrder.forEach((id, index) => {
      const item = room().differences.find(d => d.id === id);
      if (item) drawFoundMarker(ctx, item, index, now);
    });
    drawHint(ctx, now);
    drawMiss(ctx, side, now);
    drawReticle(ctx, side);
    ctx.restore();
  });
}

function formatTime(seconds) {
  const safe = Math.max(0, Math.ceil(seconds));
  return `${String(Math.floor(safe / 60)).padStart(2, '0')}:${String(safe % 60).padStart(2, '0')}`;
}

function setMessage(html) { $('message').innerHTML = html; }

function updateHud() {
  const remaining = 12 - state.found.size;
  $('remaining-count').textContent = remaining;
  $('score-value').textContent = state.score.toLocaleString('en-US');
  $('combo-value').textContent = `×${Math.max(1, state.combo)}`;
  $('hint-count').textContent = state.hints;
  $('hint-button').disabled = state.hints <= 0 || state.finished;
  $('found-pips').innerHTML = room().differences.map((item, i) =>
    `<span class="pip ${state.found.has(item.id) ? 'found' : ''}">${state.found.has(item.id) ? '✓' : i + 1}</span>`).join('');
  const timed = progress.mode === 'timed';
  const shown = timed ? TIME_LIMIT - state.elapsed : state.elapsed;
  $('time-label').textContent = timed ? 'TIME LEFT' : 'COZY TIME';
  $('time-value').textContent = formatTime(shown);
  $('time-meter').classList.toggle('urgent', timed && shown <= 45 && !state.finished);
  $('time-fill').style.width = timed ? `${Math.max(0, 100 - state.elapsed / TIME_LIMIT * 100)}%` : '100%';
  $('sound-button').textContent = isMuted() ? '×' : '♪';
}

function startRoom(index, announce = true) {
  state.roomIndex = Math.min(3, Math.max(0, index));
  state.found = new Set();
  state.foundOrder = [];
  state.score = 0;
  state.combo = 0;
  state.bestCombo = 0;
  state.misses = 0;
  state.hints = 3;
  state.hintsUsed = 0;
  state.elapsed = 0;
  state.running = true;
  state.finished = false;
  state.hintId = null;
  state.missMark = null;
  state.popId = null;
  state.camera = { zoom: 1, x: 0, y: 0 };
  state.reticle = { x: SCENE_W / 2, y: SCENE_H / 2, visible: false, side: 0 };
  sceneLayers = [renderSceneLayer(state.roomIndex, 0), renderSceneLayer(state.roomIndex, 1)];
  $('room-kicker').textContent = `${room().number} · ${room().difficulty}`;
  $('room-title').textContent = room().title;
  $('room-subtitle').textContent = room().subtitle;
  document.documentElement.style.setProperty('--teal', room().accent);
  clampCamera();
  updateHud();
  draw();
  if (announce) setMessage(`Find all <strong>12 differences</strong> — either picture counts.`);
}

function starsFor() {
  if (state.misses <= 2 && state.hintsUsed === 0 && state.elapsed <= 210) return 3;
  if (state.misses <= 7 && state.hintsUsed <= 2) return 2;
  return 1;
}

function finishRoom(won = true) {
  state.finished = true;
  state.running = false;
  if (!won) {
    showCard({
      kicker: 'THE CLOCK STRIKES',
      title: 'Midnight caught you',
      copy: `You found ${state.found.size} of 12 in ${room().shortTitle}. The curator is happy to rewind the clock.`,
      body: `<div class="result-grid"><div><span>FOUND</span><strong>${state.found.size}/12</strong></div><div><span>SCORE</span><strong>${state.score}</strong></div><div><span>MISSES</span><strong>${state.misses}</strong></div><div><span>BEST COMBO</span><strong>×${Math.max(1,state.bestCombo)}</strong></div></div>`,
      actions: [['Try again', 'primary', () => { closeCard(); startRoom(state.roomIndex); }],
        ['Room map', 'secondary', showRoomMap]],
    });
    return;
  }
  const timeBonus = progress.mode === 'timed' ? Math.max(0, Math.round((TIME_LIMIT - state.elapsed) * 4)) : 0;
  state.score += timeBonus;
  const stars = starsFor();
  const old = progress.rooms[room().id] || {};
  progress.rooms[room().id] = {
    stars: Math.max(old.stars || 0, stars),
    bestScore: Math.max(old.bestScore || 0, state.score),
    bestTime: old.bestTime ? Math.min(old.bestTime, Math.round(state.elapsed)) : Math.round(state.elapsed),
  };
  progress.unlocked = Math.max(progress.unlocked, Math.min(4, state.roomIndex + 2));
  saveProgress(progress);
  updateHud();
  playSound('win');
  const last = state.roomIndex === 3;
  showCard({
    kicker: last ? 'THE WHOLE MENAGERIE, RESTORED' : `${room().number} COMPLETE`,
    title: last ? 'Dawn over the museum' : 'Every secret found',
    copy: last
      ? 'Four rooms, forty-eight differences, one very smug cat. The night curator stamps your card in gold.'
      : `${room().title} is back in order — until tomorrow night, at least.`,
    body: `<div class="result-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <div class="result-grid">
        <div><span>SCORE</span><strong>${state.score.toLocaleString('en-US')}</strong></div>
        <div><span>TIME</span><strong>${formatTime(state.elapsed)}</strong></div>
        <div><span>ACCURACY</span><strong>${Math.round(12 / Math.max(12, 12 + state.misses) * 100)}%</strong></div>
        <div><span>BEST COMBO</span><strong>×${Math.max(1,state.bestCombo)}</strong></div>
      </div>`,
    actions: [
      [last ? 'Play again' : 'Next room →', 'primary', () => { closeCard(); startRoom(last ? 0 : state.roomIndex + 1); }],
      ['Room map', 'secondary', showRoomMap],
      ['Replay', 'secondary', () => { closeCard(); startRoom(state.roomIndex); }],
    ],
  });
}

export function markDifference(item, side = 0) {
  if (!item || state.found.has(item.id) || state.finished) return false;
  state.found.add(item.id);
  state.foundOrder.push(item.id);
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  const points = 100 + Math.min(7, state.combo - 1) * 25;
  state.score += points;
  state.popId = item.id;
  state.popStarted = performance.now();
  if (state.hintId === item.id) state.hintId = null;
  playSound('find', state.combo);
  setMessage(`<strong>+${points}</strong> · ${item.label}. ${12 - state.found.size} to go.`);
  updateHud();
  animateBriefly();
  if (state.found.size === 12) setTimeout(() => finishRoom(true), 520);
  return true;
}

function guess(x, y, side) {
  if (!state.running || state.finished || !$('overlay').hidden) return;
  const item = differenceAt(room(), x, y, state.found);
  if (item) return markDifference(item, side);
  // Clicking an already-found ring is neutral, not a punishment.
  if (differenceAt(room(), x, y, new Set())) {
    setMessage('Already in the curator’s notebook. Keep looking.');
    return false;
  }
  state.misses += 1;
  state.combo = 0;
  state.score = Math.max(0, state.score - 35);
  if (progress.mode === 'timed') state.elapsed += 4;
  state.missMark = { x, y, side, at: performance.now() };
  playSound('miss');
  setMessage(progress.mode === 'timed' ? '<strong>−35 · +4s</strong> · The cat pretends not to notice.' : '<strong>−35</strong> · The cat pretends not to notice.');
  updateHud();
  animateBriefly();
  return false;
}

let animationUntil = 0;
function animateBriefly(ms = 800) {
  animationUntil = Math.max(animationUntil, performance.now() + ms);
  requestAnimationFrame(frame);
}
function frame(now) {
  draw(now);
  if (now < animationUntil || (state.hintId && now < state.hintUntil)) requestAnimationFrame(frame);
}

function useHint() {
  if (state.hints <= 0 || state.finished || !state.running) return;
  const left = room().differences.filter(d => !state.found.has(d.id));
  if (!left.length) return;
  const item = left[(state.hintsUsed * 5 + state.found.size * 3) % left.length];
  state.hints -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 60);
  state.hintId = item.id;
  state.hintUntil = performance.now() + 3200;
  playSound('hint');
  setMessage(`The curator circles a neighbourhood, not the answer. <strong>${state.hints} hints left.</strong>`);
  updateHud();
  animateBriefly(3400);
}

function scenePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const px = (event.clientX - rect.left) / rect.width * SCENE_W;
  const py = (event.clientY - rect.top) / rect.height * SCENE_H;
  const { zoom, x, y } = state.camera;
  return {
    x: SCENE_W / 2 + (px - SCENE_W / 2 - x) / zoom,
    y: SCENE_H / 2 + (py - SCENE_H / 2 - y) / zoom,
  };
}

function setZoom(zoom, centre = null) {
  const old = state.camera.zoom;
  state.camera.zoom = zoom;
  clampCamera();
  if (centre && state.camera.zoom !== old) {
    state.camera.x -= (centre.x - SCENE_W / 2) * (state.camera.zoom - old) * 0.55;
    state.camera.y -= (centre.y - SCENE_H / 2) * (state.camera.zoom - old) * 0.55;
    clampCamera();
  }
  draw();
}

canvases.forEach((canvas, side) => {
  let drag = null;
  canvas.addEventListener('pointerdown', event => {
    drag = { x: event.clientX, y: event.clientY, moved: false, cameraX: state.camera.x, cameraY: state.camera.y };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    if (!drag || state.camera.zoom <= 1) return;
    const rect = canvas.getBoundingClientRect();
    const dx = (event.clientX - drag.x) / rect.width * SCENE_W;
    const dy = (event.clientY - drag.y) / rect.height * SCENE_H;
    if (Math.abs(dx) + Math.abs(dy) > 7) drag.moved = true;
    if (drag.moved) {
      state.camera.x = drag.cameraX + dx;
      state.camera.y = drag.cameraY + dy;
      clampCamera(); draw();
    }
  });
  canvas.addEventListener('pointerup', event => {
    if (drag && !drag.moved) {
      const point = scenePoint(canvas, event);
      guess(point.x, point.y, side);
    }
    drag = null;
  });
  canvas.addEventListener('wheel', event => {
    event.preventDefault();
    setZoom(state.camera.zoom * (event.deltaY < 0 ? 1.16 : 0.86), scenePoint(canvas, event));
  }, { passive: false });
  canvas.addEventListener('dblclick', () => setZoom(1));
});

function showCard({ kicker, title, copy, body = '', actions = [] }) {
  $('card-kicker').textContent = kicker;
  $('card-title').textContent = title;
  $('card-copy').textContent = copy;
  $('card-body').innerHTML = body;
  $('card-actions').innerHTML = '';
  for (const [label, className, action] of actions) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.textContent = label;
    button.addEventListener('click', action);
    $('card-actions').append(button);
  }
  $('overlay').hidden = false;
}

function closeCard() {
  $('overlay').hidden = true;
  if (!state.finished) state.running = true;
  state.lastTick = performance.now();
}

function showRoomMap() {
  state.running = false;
  showCard({
    kicker: 'FOUR ROOMS · FORTY-EIGHT SECRETS',
    title: 'The Moonlit Menagerie',
    copy: 'At midnight the museum rearranges itself. Compare each pair, find twelve changes, and restore the collection before dawn.',
    body: `<div id="room-grid">${ROOMS.map((item, i) => {
      const saved = progress.rooms[item.id] || {};
      const locked = i >= progress.unlocked;
      return `<button class="room-card" data-room="${i}" ${locked ? 'disabled' : ''}>
        <canvas width="920" height="800" data-thumb="${i}"></canvas>
        <small>${item.number.toUpperCase()} · ${item.difficulty.toUpperCase()}</small>
        <strong>${item.shortTitle}</strong>
        <span>${locked ? '🔒 Finish the previous room' : saved.bestScore ? `Best ${saved.bestScore.toLocaleString('en-US')} · ${formatTime(saved.bestTime)}` : '12 differences'}</span>
        <span class="stars">${'★'.repeat(saved.stars || 0)}${'☆'.repeat(3 - (saved.stars || 0))}</span>
      </button>`;
    }).join('')}</div>
    <div id="mode-row">
      <button class="mode-button ${progress.mode === 'timed' ? 'selected' : ''}" data-mode="timed">◷ Timed · 5:00</button>
      <button class="mode-button ${progress.mode === 'cozy' ? 'selected' : ''}" data-mode="cozy">☾ Cozy · no clock</button>
    </div>`,
    actions: [['Continue current room', 'primary', closeCard]],
  });
  document.querySelectorAll('[data-thumb]').forEach(canvas => {
    PAINTERS[Number(canvas.dataset.thumb)](canvas.getContext('2d'), 0);
  });
  document.querySelectorAll('[data-room]').forEach(button => button.addEventListener('click', () => {
    closeCard(); startRoom(Number(button.dataset.room));
  }));
  document.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => {
    progress.mode = button.dataset.mode;
    saveProgress(progress);
    showRoomMap(); updateHud();
  }));
}

function showPause() {
  if (state.finished) return;
  state.running = false;
  showCard({
    kicker: 'PAUSED',
    title: 'Tea with the curator',
    copy: `${12 - state.found.size} differences remain in ${room().shortTitle}. The paintings promise to behave.`,
    actions: [['Resume', 'primary', closeCard], ['Room map', 'secondary', showRoomMap],
      ['Restart', 'secondary', () => { closeCard(); startRoom(state.roomIndex); }]],
  });
}

function showHelp() {
  state.running = false;
  showCard({
    kicker: 'HOW TO PLAY',
    title: 'A fair hunt',
    copy: 'Every room hides twelve real changes: missing objects, colours, counts, poses, patterns and light.',
    body: `<div class="help-list">
      <p>• Click <b>either picture</b>; both sides receive the same gold ring.</p>
      <p>• Consecutive finds build a combo. A miss costs points, and four seconds in Timed mode.</p>
      <p>• Hints circle a neighbourhood for a few seconds — never the exact answer.</p>
      <p>• Scroll to zoom, drag to pan, double-click to reset. WASD moves the reticle and Enter marks.</p>
      <p>• Finish rooms to unlock the next, earn stars and keep your best score and time.</p>
    </div>`,
    actions: [['Back to the hunt', 'primary', closeCard]],
  });
}

$('hint-button').addEventListener('click', useHint);
$('zoom-in').addEventListener('click', () => setZoom(state.camera.zoom * 1.25));
$('zoom-out').addEventListener('click', () => setZoom(state.camera.zoom / 1.25));
$('zoom-value').addEventListener('click', () => setZoom(1));
$('pause-button').addEventListener('click', showPause);
$('restart-button').addEventListener('click', () => startRoom(state.roomIndex));
$('help-button').addEventListener('click', showHelp);
$('brand').addEventListener('click', showRoomMap);
$('card-close').addEventListener('click', closeCard);
$('sound-button').addEventListener('click', () => {
  setMuted(!isMuted());
  progress.muted = isMuted();
  saveProgress(progress);
  updateHud();
});

window.addEventListener('keydown', event => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 42 : 18;
  const moves = { arrowleft: [-step,0], a: [-step,0], arrowright: [step,0], d: [step,0],
    arrowup: [0,-step], w: [0,-step], arrowdown: [0,step], s: [0,step] };
  if (moves[key]) {
    event.preventDefault();
    state.reticle.visible = true;
    state.reticle.x = Math.min(SCENE_W, Math.max(0, state.reticle.x + moves[key][0]));
    state.reticle.y = Math.min(SCENE_H, Math.max(0, state.reticle.y + moves[key][1]));
    draw();
  } else if (key === 'enter' || key === ' ') {
    event.preventDefault();
    state.reticle.visible = true;
    guess(state.reticle.x, state.reticle.y, state.reticle.side);
  } else if (key === 'tab') {
    event.preventDefault();
    state.reticle.side = 1 - state.reticle.side;
    state.reticle.visible = true;
    draw();
  } else if (key === 'h') useHint();
  else if (key === 'p' || key === 'escape') $('overlay').hidden ? showPause() : closeCard();
  else if (key === 'r') { closeCard(); startRoom(state.roomIndex); }
  else if (key === 'l') showRoomMap();
  else if (key === 'm') $('sound-button').click();
  else if (key === '0') setZoom(1);
  else if (key === '+' || key === '=') setZoom(state.camera.zoom * 1.25);
  else if (key === '-') setZoom(state.camera.zoom / 1.25);
});

setInterval(() => {
  const now = performance.now();
  if (state.running && !state.finished && $('overlay').hidden) {
    state.elapsed += Math.min(1, (now - state.lastTick) / 1000);
    if (progress.mode === 'timed' && state.elapsed >= TIME_LIMIT) {
      state.elapsed = TIME_LIMIT;
      updateHud();
      finishRoom(false);
    } else updateHud();
  }
  state.lastTick = now;
}, 200);

// Deterministic real-game states for the maker's screenshots and browser
// tests. Finds go through markDifference, hints through useHint.
function applyQueryState() {
  const query = new URLSearchParams(location.search);
  const scene = Number(query.get('scene') || 0);
  startRoom(Number.isFinite(scene) ? scene : 0, false);
  if (query.get('unlock') === 'all') progress.unlocked = 4;
  const wanted = (query.get('ids') || '').split(',').filter(Boolean);
  const count = Number(query.get('found') || 0);
  const items = wanted.length
    ? wanted.map(id => room().differences.find(d => d.id === id)).filter(Boolean)
    : room().differences.slice(0, Math.min(11, count));
  items.forEach(item => markDifference(item));
  state.elapsed = Number(query.get('elapsed') || state.elapsed);
  if (query.get('zoom')) setZoom(Number(query.get('zoom')));
  if (query.get('hint') === '1') useHint();
  if (query.get('map') === '1') showRoomMap();
  if (query.get('still') === '1') {
    state.running = false;
    if (state.hintId) state.hintUntil = performance.now() + 60000;
  }
  updateHud();
  draw();
}

applyQueryState();
window.__moonlitMenagerie = { state, ROOMS, startRoom, guess, useHint, markDifference, renderSceneLayer, draw };
