// render.js — draws one whole frame: backdrop, HUD, the two panels with
// found-marker rings on both, hint pulses, particles, the keyboard
// crosshair, and the pause / complete / time-up overlays.

import { PANEL_H, PANEL_W } from './differences.js';
import { PANEL_X, PANEL_Y, VIEW_H, VIEW_W, drawBottomBar, drawHud, formatTime } from './hud.js';
import { circle, label, line, roundedRect, seededRandom, star } from './paint.js';
import { SCENE_PAINTERS } from './scenes.js';

export function renderFrame(c, state, levels, now) {
  drawBackdrop(c);
  const level = levels[state.levelIndex];
  drawHud(c, state, level, now);
  for (let panel = 0; panel < 2; panel++) drawPanel(c, state, level, panel, now);
  drawBottomBar(c, state, levels);
  drawMessageToast(c, state, now);
  if (state.phase === 'paused') drawPausedOverlay(c);
  if (state.phase === 'complete') drawCompleteOverlay(c, state, level);
  if (state.phase === 'timeup') drawTimeUpOverlay(c, state, level);
  if (state.timeLeft <= 30 && state.phase === 'playing') drawUrgentVignette(c, now);
}

function drawBackdrop(c) {
  const g = c.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#241f42');
  g.addColorStop(1, '#171331');
  c.fillStyle = g;
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  const rand = seededRandom(777);
  for (let i = 0; i < 110; i++) {
    circle(c, rand() * VIEW_W, rand() * VIEW_H, 1.4, 'rgba(246,236,216,0.14)', null);
  }
}

function drawPanel(c, state, level, panel, now) {
  const shaking = now < state.shakeUntil;
  const shakeX = shaking ? Math.sin(now / 18) * 5 : 0;
  const x = PANEL_X[panel] + shakeX;
  const y = PANEL_Y;
  // Frame with a soft drop shadow.
  roundedRect(c, x - 5, y - 3, PANEL_W + 10, PANEL_H + 12, 18, 'rgba(0,0,0,0.4)', null);
  c.save();
  c.beginPath();
  c.roundRect(x, y, PANEL_W, PANEL_H, 14);
  c.clip();
  c.translate(x, y);
  SCENE_PAINTERS[level.id](c, panel);
  drawFoundMarkers(c, state, level, panel, now);
  drawHintPulse(c, state, panel, now);
  drawWrongFlash(c, state, panel, now);
  drawParticles(c, state, panel, now);
  drawFloaters(c, state, panel, now);
  if (state.hover && state.hover.panel === panel && state.phase === 'playing') {
    circle(c, state.hover.x, state.hover.y, 26, null, 'rgba(255,248,234,0.75)', 2.5);
    circle(c, state.hover.x, state.hover.y, 2.5, 'rgba(255,248,234,0.9)', null);
  }
  if (state.crosshair.visible && state.crosshair.panel === panel && state.phase === 'playing') {
    drawCrosshair(c, state.crosshair.x, state.crosshair.y, now);
  }
  c.restore();
  roundedRect(c, x, y, PANEL_W, PANEL_H, 14, null, 'rgba(246,236,216,0.5)', 3);
  // Panel tag: which is the original, which is the twin.
  const tag = panel === 0 ? 'ORIGINAL' : 'TWIN — spot the changes';
  c.font = "800 13px Georgia, serif";
  const tagW = c.measureText(tag).width + 24;
  roundedRect(c, x + 12, y + 12, tagW, 26, 13, 'rgba(23,19,49,0.78)', 'rgba(246,236,216,0.4)', 1.5);
  label(c, tag, x + 12 + tagW / 2, y + 26, 13, '#f6ecd8');
}

function markerPosition(diff, panel) {
  if (panel === 1 && diff.twinX !== undefined) return { x: diff.twinX, y: diff.twinY };
  return { x: diff.x, y: diff.y };
}

function drawFoundMarkers(c, state, level, panel, now) {
  for (const diff of level.differences) {
    if (!state.found.has(diff.id)) continue;
    const { x, y } = markerPosition(diff, panel);
    const age = now - (state.foundAt.get(diff.id) ?? now);
    const pop = age < 320 ? 1 + 0.45 * Math.sin((age / 320) * Math.PI) * (1 - age / 320) : 1;
    const r = Math.min(diff.r, 44) * pop;
    circle(c, x, y, r + 4, null, 'rgba(255,248,234,0.9)', 5);
    circle(c, x, y, r, null, '#2ea86a', 5);
    // Little check badge on the ring's shoulder.
    const bx = x + r * 0.72;
    const by = y - r * 0.72;
    circle(c, bx, by, 13, '#2ea86a', '#fff8ea', 3);
    line(c, bx - 6, by, bx - 1.5, by + 5, '#fff8ea', 3.5);
    line(c, bx - 1.5, by + 5, bx + 7, by - 5, '#fff8ea', 3.5);
  }
}

function drawHintPulse(c, state, panel, now) {
  if (!state.hintPulse || now > state.hintPulse.until) return;
  const { x, y } = markerPosition(state.hintPulse.diff, panel);
  const t = (now % 900) / 900;
  circle(c, x, y, 30 + t * 70, null, `rgba(242,184,75,${0.85 * (1 - t)})`, 5);
  circle(c, x, y, 16 + t * 40, null, `rgba(255,233,168,${0.9 * (1 - t)})`, 4);
  star(c, x, y, 12, 'rgba(242,184,75,0.9)', null);
}

function drawWrongFlash(c, state, panel, now) {
  if (!state.wrongFlash || state.wrongFlash.panel !== panel || now > state.wrongFlash.until) return;
  const { x, y } = state.wrongFlash;
  const alpha = Math.max(0, (state.wrongFlash.until - now) / 650);
  c.save();
  c.globalAlpha = alpha;
  circle(c, x, y, 30, 'rgba(224,101,79,0.25)', '#e0654f', 4);
  line(c, x - 13, y - 13, x + 13, y + 13, '#e0654f', 6);
  line(c, x + 13, y - 13, x - 13, y + 13, '#e0654f', 6);
  c.restore();
}

function drawParticles(c, state, panel, now) {
  for (const p of state.particles) {
    if (p.panel !== panel) continue;
    const age = (now - p.born) / 750;
    if (age < 0 || age > 1) continue;
    const x = p.x + p.vx * age;
    const y = p.y + p.vy * age + 46 * age * age;
    c.save();
    c.globalAlpha = 1 - age;
    star(c, x, y, 7 * (1 - age * 0.5), p.colour, null);
    c.restore();
  }
}

function drawFloaters(c, state, panel, now) {
  for (const f of state.floaters) {
    if (f.panel !== panel) continue;
    const age = (now - f.born) / 1100;
    if (age < 0 || age > 1) continue;
    c.save();
    c.globalAlpha = 1 - age * age;
    label(c, f.text, f.x, f.y - age * 52, 24, f.colour);
    c.restore();
  }
}

function drawCrosshair(c, x, y, now) {
  const r = 30 + Math.sin(now / 240) * 3;
  circle(c, x, y, r, null, '#ffd66e', 3.5);
  circle(c, x, y, r + 5, null, 'rgba(23,19,49,0.55)', 2);
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    line(c, x + dx * (r - 9), y + dy * (r - 9), x + dx * (r + 9), y + dy * (r + 9), '#ffd66e', 3.5);
  }
  circle(c, x, y, 3, '#ffd66e', null);
}

function drawMessageToast(c, state, now) {
  if (!state.message || now > state.messageUntil) return;
  c.font = "800 19px Georgia, serif";
  const w = c.measureText(state.message).width + 44;
  roundedRect(c, (VIEW_W - w) / 2, PANEL_Y + PANEL_H - 52, w, 40, 20, 'rgba(23,19,49,0.88)', 'rgba(246,236,216,0.45)', 2);
  label(c, state.message, VIEW_W / 2, PANEL_Y + PANEL_H - 31, 19, '#fff8ea');
}

function drawUrgentVignette(c, now) {
  const alpha = 0.1 + 0.08 * Math.sin(now / 160);
  c.strokeStyle = `rgba(224,101,79,${alpha + 0.12})`;
  c.lineWidth = 10;
  c.strokeRect(5, 5, VIEW_W - 10, VIEW_H - 10);
}

function overlayCard(c, w, h) {
  c.fillStyle = 'rgba(15,12,34,0.45)';
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  const x = (VIEW_W - w) / 2;
  const y = (VIEW_H - h) / 2;
  roundedRect(c, x, y, w, h, 24, '#2c2650', 'rgba(246,236,216,0.5)', 3);
  return { x, y };
}

function drawPausedOverlay(c) {
  const { x, y } = overlayCard(c, 440, 240);
  label(c, 'Paused', x + 220, y + 66, 44, '#fff8ea');
  label(c, 'The twins are holding still for you.', x + 220, y + 116, 18, '#c9b8e8', 'center', 600);
  label(c, 'Press P or the ❚❚ button to keep hunting', x + 220, y + 168, 17, '#f2b84b', 'center', 700);
}

function drawCompleteOverlay(c, state, level) {
  const { x, y } = overlayCard(c, 540, 332);
  label(c, `${level.title} complete!`, x + 270, y + 56, 40, '#fff8ea');
  for (let i = 0; i < 3; i++) {
    const filled = i < state.stars;
    star(c, x + 270 + (i - 1) * 84, y + 128, i === 1 ? 42 : 34, filled ? '#f2b84b' : 'rgba(201,184,232,0.25)', filled ? '#8a5a1e' : null);
  }
  label(c, `All ${level.differences.length} differences found`, x + 270, y + 192, 21, '#c9b8e8', 'center', 700);
  label(c, `Time left ${formatTime(state.timeLeft)}  ·  Strikes ${state.strikes}  ·  Score ${state.score}`, x + 270, y + 228, 19, '#f6ecd8', 'center', 700);
  const next = state.levelIndex < 2 ? `Press Enter for Level ${state.levelIndex + 2}` : 'You finished every picture — press R to play again';
  label(c, next, x + 270, y + 272, 19, '#f2b84b', 'center', 800);
  label(c, 'or pick a level below · R replays this one', x + 270, y + 304, 15, '#8f86b8', 'center', 600);
}

function drawTimeUpOverlay(c, state, level) {
  const { x, y } = overlayCard(c, 520, 320);
  label(c, state.strikes >= 5 ? 'Too many wrong taps' : 'Time up!', x + 260, y + 62, 42, '#ff8a7a');
  label(c, `You found ${state.found.size} of ${level.differences.length} in ${level.title}.`, x + 260, y + 124, 21, '#f6ecd8', 'center', 700);
  label(c, 'The remaining differences stay hidden… this time.', x + 260, y + 162, 17, '#c9b8e8', 'center', 600);
  label(c, 'Press R or Enter to try the picture again', x + 260, y + 228, 19, '#f2b84b', 'center', 800);
  label(c, 'Hints cost 15 seconds — spend them on the last few', x + 260, y + 268, 15, '#8f86b8', 'center', 600);
}
