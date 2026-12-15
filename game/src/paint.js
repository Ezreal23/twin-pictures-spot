// paint.js — shared hand-drawn-feel canvas primitives for every scene.
// Both panels are painted by the same code with the same seeded texture,
// so the only pixels that differ are the planted differences.

export const INK = '#3b2a20';

export function seededRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function roundedRect(c, x, y, w, h, r, fill, stroke = INK, lineWidth = 3) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lineWidth; c.stroke(); }
}

export function circle(c, x, y, r, fill, stroke = INK, lineWidth = 3) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lineWidth; c.stroke(); }
}

export function ellipse(c, x, y, rx, ry, fill, stroke = null, lineWidth = 3) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lineWidth; c.stroke(); }
}

export function polygon(c, points, fill, stroke = INK, lineWidth = 3) {
  c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lineWidth; c.lineJoin = 'round'; c.stroke(); }
}

export function line(c, x1, y1, x2, y2, stroke = INK, lineWidth = 3) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = lineWidth; c.lineCap = 'round'; c.stroke();
}

export function curve(c, x1, y1, cx, cy, x2, y2, stroke = INK, lineWidth = 3) {
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2);
  c.strokeStyle = stroke; c.lineWidth = lineWidth; c.lineCap = 'round'; c.stroke();
}

export function label(c, text, x, y, size, fill, align = 'center', weight = 800) {
  c.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillStyle = fill; c.fillText(text, x, y);
}

export function softShadow(c, x, y, rx, ry, alpha = 0.18) {
  ellipse(c, x, y, rx, ry, `rgba(40,24,14,${alpha})`);
}

export function verticalGradient(c, y0, y1, stops) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  return g;
}

/** Deterministic paper-grain speckles, identical on both panels. */
export function paperGrain(c, w, h, seed, colour = 'rgba(90,60,30,0.07)', count = 260) {
  const rand = seededRandom(seed);
  c.fillStyle = colour;
  for (let i = 0; i < count; i++) {
    c.fillRect(rand() * w, rand() * h, 2.2, 2.2);
  }
}

/** A five-point star centred at (x, y). */
export function star(c, x, y, r, fill, stroke = INK) {
  const points = [];
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const radius = i % 2 === 0 ? r : r * 0.45;
    points.push([x + Math.cos(angle) * radius, y + Math.sin(angle) * radius]);
  }
  polygon(c, points, fill, stroke, 2);
}

/** A simple layered flower: petals around a centre. */
export function flower(c, x, y, r, petal, centre = '#f7c948') {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(c, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.55, petal, INK, 2);
  }
  circle(c, x, y, r * 0.42, centre, INK, 2);
}

/** A leafy sprig: stem with alternating leaves. */
export function sprig(c, x, y, height, lean, leaf = '#4e9a51') {
  const topX = x + lean;
  curve(c, x, y, x + lean * 0.3, y - height * 0.6, topX, y - height, '#35663a', 3);
  for (let i = 1; i <= 4; i++) {
    const t = i / 5;
    const lx = x + lean * t * t;
    const ly = y - height * t;
    const dir = i % 2 === 0 ? 1 : -1;
    ellipse(c, lx + dir * 11, ly, 13, 6, leaf, INK, 2);
  }
}
