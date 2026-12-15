// hud.js — the frame around the twin panels: title, the big found/remain
// counter, the countdown bar that changes colour as time runs out,
// score, strikes, hint/pause buttons and the level picker.

import { circle, label, roundedRect, star } from './paint.js';

export const VIEW_W = 1200;
export const VIEW_H = 750;
export const PANEL_Y = 116;
export const PANEL_X = [24, 612];
export const HINT_BUTTON = { x: 1024, y: 16, w: 92, h: 44 };
export const PAUSE_BUTTON = { x: 1124, y: 16, w: 52, h: 44 };
export const LEVEL_BUTTONS = [0, 1, 2].map((i) => ({ x: 428 + i * 118, y: 686, w: 108, h: 42, level: i }));

export function formatTime(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

export function pointInRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

function drawButton(c, rect, text, { fill = '#3a3358', textColour = '#f6ecd8', size = 19 } = {}) {
  roundedRect(c, rect.x, rect.y, rect.w, rect.h, 12, fill, 'rgba(246,236,216,0.35)', 2);
  label(c, text, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1, size, textColour);
}

export function drawHud(c, state, level, now) {
  // Title block, top left.
  label(c, 'TWIN PICTURES', 24, 36, 31, '#f6ecd8', 'left');
  label(c, `Level ${state.levelIndex + 1} · ${level.title}`, 24, 72, 20, '#c9b8e8', 'left', 700);
  label(c, level.subtitle, 24, 94, 14, '#8f86b8', 'left', 600);

  // The counter pill, dead centre and readable at a glance.
  const total = level.differences.length;
  const found = state.found.size;
  const remain = total - found;
  roundedRect(c, 372, 12, 456, 84, 20, '#2c2650', 'rgba(246,236,216,0.3)', 2);
  label(c, `${found} of ${total} found · ${remain} remain`, 600, 42, 33, '#fff8ea');
  // One pip per difference: filled gold when found.
  const pipGap = 26;
  const pipStart = 600 - ((total - 1) * pipGap) / 2;
  for (let i = 0; i < total; i++) {
    const x = pipStart + i * pipGap;
    if (i < found) star(c, x, 76, 9, '#f2b84b', null);
    else circle(c, x, 76, 7, null, 'rgba(246,236,216,0.45)', 2);
  }

  // Countdown: number plus a bar that drains and reddens.
  const fraction = Math.max(0, state.timeLeft / level.timeLimit);
  const urgent = state.timeLeft <= 30 && state.phase === 'playing';
  const pulse = urgent ? 0.72 + 0.28 * Math.sin(now / 130) : 1;
  label(c, formatTime(state.timeLeft), 920, 36, 38, urgent ? '#ff8a7a' : '#fff8ea');
  roundedRect(c, 848, 58, 160, 16, 8, '#241f42', 'rgba(246,236,216,0.25)', 1.5);
  const barColour = fraction > 0.45 ? '#5ec97e' : fraction > 0.22 ? '#f2b84b' : '#e0654f';
  c.save();
  c.globalAlpha = pulse;
  if (fraction > 0.01) roundedRect(c, 850, 60, 156 * fraction, 12, 6, barColour, null);
  c.restore();
  label(c, urgent ? 'HURRY!' : 'time left', 928, 90, 13, urgent ? '#ff8a7a' : '#8f86b8', 'center', 700);

  drawButton(c, HINT_BUTTON, `Hint ×${state.hintsLeft}`, {
    fill: state.hintsLeft > 0 ? '#7a5a2e' : '#3a3358',
    textColour: state.hintsLeft > 0 ? '#ffe9a8' : '#8f86b8',
  });
  drawButton(c, PAUSE_BUTTON, state.phase === 'paused' ? '▶' : '❚❚', { size: 17 });
  label(c, `Score ${state.score}`, 1100, 82, 18, '#f6ecd8', 'center', 700);
}

export function drawBottomBar(c, state, levels) {
  label(c, 'Click either picture to mark a difference', 24, 692, 16, '#c9b8e8', 'left', 700);
  label(c, 'Arrows + Enter mark · H hint · P pause · R restart · M mute', 24, 716, 14, '#8f86b8', 'left', 600);
  for (const button of LEVEL_BUTTONS) {
    const active = button.level === state.levelIndex;
    const done = state.completedLevels.has(button.level);
    drawButton(c, button, `${done ? '✓ ' : ''}${button.level + 1} ${levels[button.level].title.split(' ')[0]}`, {
      fill: active ? '#7a5a2e' : '#3a3358',
      textColour: active ? '#ffe9a8' : '#c9b8e8',
      size: 16,
    });
  }
  // Strikes: five small crosses that fill red as wrong taps land.
  label(c, 'Strikes', 1036, 692, 14, '#8f86b8', 'left', 700);
  for (let i = 0; i < 5; i++) {
    const x = 1048 + i * 26;
    const used = i < state.strikes;
    label(c, '✕', x, 716, 20, used ? '#ff8a7a' : 'rgba(201,184,232,0.35)');
  }
}
