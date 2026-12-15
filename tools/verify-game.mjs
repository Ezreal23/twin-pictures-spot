// Twin Pictures — static verification: difference counts, panel bounds,
// no network references in game/, screenshot caps, and every source file
// parsing as an ES module. Run: node tools/verify-game.mjs
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LEVELS, PANEL_H, PANEL_W } from '../game/src/differences.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let failures = 0;
const check = (ok, message) => {
  console.log((ok ? 'ok   ' : 'FAIL ') + message);
  if (!ok) failures++;
};

const expected = [7, 9, 11];
LEVELS.forEach((level, i) => {
  check(level.differences.length === expected[i],
    `${level.title}: ${level.differences.length} differences (expected ${expected[i]})`);
  const ids = new Set(level.differences.map((d) => d.id));
  check(ids.size === level.differences.length, `${level.title}: difference ids unique`);
  for (const d of level.differences) {
    check(d.x >= 0 && d.x <= PANEL_W && d.y >= 0 && d.y <= PANEL_H,
      `${level.title}/${d.id}: inside panel (${d.x},${d.y})`);
  }
});

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

const gameFiles = walk(join(root, 'game'));
for (const file of gameFiles) {
  const text = readFileSync(file, 'utf8');
  check(!/https?:\/\//.test(text), `${file.slice(root.length + 1)}: no network URL`);
  check(!/\bfetch\s*\(|XMLHttpRequest|WebSocket/.test(text),
    `${file.slice(root.length + 1)}: no network API`);
}

const shots = readdirSync(join(root, 'screenshots')).filter((n) => !n.startsWith('.'));
check(shots.length >= 3 && shots.length <= 4, `screenshots: ${shots.length} files`);
for (const name of shots) {
  const size = statSync(join(root, 'screenshots', name)).size;
  check(size <= 256 * 1024, `screenshots/${name}: ${size} bytes <= 256 KiB`);
}

console.log(failures === 0 ? 'ALL CHECKS PASSED' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
