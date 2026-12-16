// Static validation: data contract, offline references and gate sizes.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOMS, differenceAt } from '../game/src/difference-data.js';

const root = fileURLToPath(new URL('..', import.meta.url));
let checks = 0;
const ok = (condition, label) => {
  checks++;
  if (!condition) throw new Error(`FAIL: ${label}`);
  console.log(`ok ${checks} - ${label}`);
};

ok(ROOMS.length === 4, 'four rooms');
const ids = new Set();
for (const room of ROOMS) {
  ok(room.differences.length === 12, `${room.id} has 12 differences`);
  for (const d of room.differences) {
    ok(!ids.has(d.id), `${d.id} unique`);
    ids.add(d.id);
    ok(d.x - d.rx >= -30 && d.x + d.rx <= 950 && d.y - d.ry >= -20 && d.y + d.ry <= 820, `${d.id} hotspot in frame`);
    ok(differenceAt(room, d.x, d.y, new Set())?.id === d.id, `${d.id} centre hits itself`);
    ok(differenceAt(room, d.x + d.rx * 0.9, d.y, new Set()) !== null, `${d.id} edge is forgiving`);
  }
}
ok(ids.size === 48, '48 differences total');

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]);
}
const gameFiles = walk(join(root, 'game'));
const source = gameFiles.filter(f => /\.(html|js|css)$/.test(f));
const text = source.map(f => readFileSync(f, 'utf8')).join('\n');
ok(!/fetch\s*\(|WebSocket|XMLHttpRequest|serviceWorker/.test(text), 'no network APIs');
ok(!/(src|href)=["']https?:/.test(text), 'no remote references');
ok(source.reduce((n, f) => n + statSync(f).size, 0) < 163840, 'source fits dossier text cap');
const shots = readdirSync(join(root, 'screenshots')).filter(f => !f.startsWith('.'));
ok(shots.length === 4, 'four screenshots');
for (const shot of shots) {
  const bytes = statSync(join(root, 'screenshots', shot)).size;
  ok(bytes <= 262144, `${shot} is ${bytes} bytes (<= 256 KiB)`);
}
console.log(`\n${checks} checks passed; game files=${gameFiles.length}; source bytes=${source.reduce((n,f)=>n+statSync(f).size,0)}`);
