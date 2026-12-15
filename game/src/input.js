// input.js — mouse and keyboard, translated into game actions.
// Clicking either panel marks that spot; the arrow keys move a crosshair
// (Tab swaps panels) and Enter/Space marks, so the whole game is playable
// without a mouse.

import { PANEL_H, PANEL_W } from './differences.js';
import { PANEL_X, PANEL_Y, VIEW_H, VIEW_W } from './hud.js';

/** Convert a browser mouse event to 1200x750 view coordinates. */
export function toViewCoords(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

/** Which panel a view point is in, and where inside it — or null. */
export function panelAt(viewX, viewY) {
  for (let panel = 0; panel < 2; panel++) {
    const x = viewX - PANEL_X[panel];
    const y = viewY - PANEL_Y;
    if (x >= 0 && x <= PANEL_W && y >= 0 && y <= PANEL_H) return { panel, x, y };
  }
  return null;
}

export function attachInput(canvas, actions) {
  canvas.addEventListener('mousemove', (event) => {
    const { x, y } = toViewCoords(canvas, event);
    actions.onHover(x, y);
  });
  canvas.addEventListener('mouseleave', () => actions.onHover(-1, -1));
  canvas.addEventListener('click', (event) => {
    const { x, y } = toViewCoords(canvas, event);
    actions.onClick(x, y);
  });
  window.addEventListener('keydown', (event) => {
    const key = event.key;
    const handled = [
      'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'Enter', 'Tab',
    ].includes(key);
    if (handled) event.preventDefault();
    actions.onKey(key, event.shiftKey);
  });
}

/** Move the crosshair, clamped inside its panel; wraps to the twin at edges. */
export function moveCrosshair(crosshair, dx, dy) {
  crosshair.visible = true;
  crosshair.x += dx;
  crosshair.y += dy;
  if (crosshair.x > PANEL_W && crosshair.panel === 0) { crosshair.panel = 1; crosshair.x -= PANEL_W; }
  if (crosshair.x < 0 && crosshair.panel === 1) { crosshair.panel = 0; crosshair.x += PANEL_W; }
  crosshair.x = Math.min(PANEL_W - 8, Math.max(8, crosshair.x));
  crosshair.y = Math.min(PANEL_H - 8, Math.max(8, crosshair.y));
}
