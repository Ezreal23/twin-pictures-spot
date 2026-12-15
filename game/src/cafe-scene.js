// cafe-scene.js — Level 1 "Cozy Café", painted from scratch on canvas.
// paintCafe(c, side): side 0 is the original, side 1 is the twin.
// Every `alt(a, b)` below is one planted difference (see differences.js);
// everything else is drawn identically on both panels.

import {
  INK, circle, curve, ellipse, flower, label, line, paperGrain, polygon,
  roundedRect, softShadow, sprig, star, verticalGradient,
} from './paint.js';

export function paintCafe(c, side) {
  const alt = (original, twin) => (side === 1 ? twin : original);

  // Wall, wainscot and plank floor.
  c.fillStyle = verticalGradient(c, 0, 544, [[0, '#f8e7c8'], [0.72, '#f0d7ae'], [1, '#e8c795']]);
  c.fillRect(0, 0, 564, 544);
  c.fillStyle = '#7fae9d'; c.fillRect(0, 372, 564, 84);
  line(c, 0, 372, 564, 372, INK, 3);
  for (let x = 28; x < 564; x += 56) line(c, x, 380, x, 448, 'rgba(59,42,32,0.35)', 2);
  c.fillStyle = '#b07a4a'; c.fillRect(0, 456, 564, 88);
  for (let i = 0; i < 5; i++) line(c, 0, 456 + i * 18, 564, 456 + i * 18, 'rgba(59,42,32,0.4)', 2);
  for (let x = 40; x < 564; x += 92) line(c, x, 456, x - 18, 544, 'rgba(59,42,32,0.3)', 2);

  paintWindow(c, alt);
  paintMenuBoard(c, alt);
  paintClock(c, alt);
  paintShelf(c, alt);
  paintPictureFrame(c);
  paintWallPoster(c);
  paintStringLights(c);
  paintHangingLamps(c, alt);
  paintCounter(c, alt);
  paintCafeTables(c, alt);
  paintRugAndStools(c);
  paperGrain(c, 564, 544, 1101);
}

function paintWindow(c, alt) {
  // Arched window with a little street outside.
  roundedRect(c, 34, 64, 168, 188, 42, '#bfe3ef');
  c.save();
  c.beginPath(); c.roundRect(34, 64, 168, 188, 42); c.clip();
  circle(c, 76, 104, 20, '#ffd66e', null);
  ellipse(c, 150, 96, 34, 13, '#ffffff');
  ellipse(c, 118, 112, 26, 10, '#ffffff');
  polygon(c, [[34, 252], [34, 196], [86, 172], [138, 196], [138, 252]], '#e8a37c');
  polygon(c, [[118, 252], [118, 208], [164, 186], [210, 208], [210, 252]], '#d98c6a');
  for (const [x, y] of [[58, 212], [92, 212], [58, 232], [150, 222], [182, 222]]) {
    roundedRect(c, x, y, 16, 18, 3, '#fff3c4', INK, 2);
  }
  c.restore();
  roundedRect(c, 34, 64, 168, 188, 42, null, INK, 4);
  line(c, 118, 66, 118, 250, INK, 3);
  line(c, 36, 158, 200, 158, INK, 3);
  // Curtains with a dot pattern, tied back.
  for (const x of [34, 168]) {
    polygon(c, [[x, 64], [x + 34, 64], [x + 26, 150], [x + 34, 252], [x, 252]], '#c95d63');
    for (let y = 88; y < 240; y += 30) {
      circle(c, x + 14, y, 4, '#f6d8a8', null);
      circle(c, x + 24, y + 14, 4, '#f6d8a8', null);
    }
  }
  // Sill, a tiny plant — and, on the original only, the cat. [window-cat]
  roundedRect(c, 26, 248, 184, 14, 6, '#8a5a36');
  roundedRect(c, 52, 226, 26, 24, 4, '#c96f4a');
  sprig(c, 65, 228, 34, -4);
  if (alt(true, false)) paintSillCat(c);
}

function paintSillCat(c) {
  ellipse(c, 152, 228, 26, 20, '#5a4a42');            // body
  circle(c, 138, 202, 17, '#5a4a42');                  // head
  polygon(c, [[126, 192], [128, 176], [140, 188]], '#5a4a42');
  polygon(c, [[144, 188], [154, 176], [156, 192]], '#5a4a42');
  polygon(c, [[129, 189], [130, 181], [137, 188]], '#e8a7b8', null);
  circle(c, 132, 202, 3, '#ffd66e', null);
  circle(c, 145, 202, 3, '#ffd66e', null);
  curve(c, 176, 236, 196, 226, 192, 204, '#5a4a42', 7); // tail
  ellipse(c, 140, 246, 10, 5, '#5a4a42');
  ellipse(c, 164, 246, 10, 5, '#5a4a42');
}

function paintMenuBoard(c, alt) {
  roundedRect(c, 224, 84, 164, 108, 10, '#33544a', INK, 4);
  roundedRect(c, 234, 93, 144, 90, 7, null, 'rgba(246,232,200,0.55)', 2);
  label(c, 'MENU', 282, 110, 24, '#f6e8c8');
  // The day's-special badge: a gold star, or an empty ring on the twin. [menu-badge]
  circle(c, 356, 118, 17, '#f2b84b');
  if (alt(true, false)) star(c, 356, 118, 11, '#fff3c4');
  else circle(c, 356, 118, 8, null, '#8a5a36', 3);
  const items = [['espresso', '3'], ['flat white', '4'], ['croissant', '4'], ['plum tart', '5']];
  items.forEach(([name, price], i) => {
    const y = 136 + i * 15;
    label(c, name, 244, y, 13, '#e9f2e4', 'left', 600);
    for (let x = 316; x < 352; x += 8) circle(c, x, y + 3, 1.6, 'rgba(233,242,228,0.6)', null);
    label(c, price, 366, y, 13, '#f6e8c8', 'right', 700);
  });
}

function paintClock(c, alt) {
  circle(c, 488, 98, 38, '#fff8ea', INK, 5);
  circle(c, 488, 98, 31, null, '#d9b98a', 2);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(c, 488 + Math.sin(a) * 26, 98 - Math.cos(a) * 26, i % 3 === 0 ? 3 : 1.8, INK, null);
  }
  // 10:10 on the original, 4:35 on the twin. [clock-hands]
  const [hourAngle, minuteAngle] = alt([305, 60], [137, 210]);
  const hand = (deg, len, w) => {
    const a = (deg * Math.PI) / 180;
    line(c, 488, 98, 488 + Math.sin(a) * len, 98 - Math.cos(a) * len, INK, w);
  };
  hand(hourAngle, 17, 5);
  hand(minuteAngle, 25, 4);
  circle(c, 488, 98, 4, '#c95d63', INK, 2);
}

function paintShelf(c, alt) {
  // Shelf of jars, cups and books under the clock.
  roundedRect(c, 392, 186, 158, 10, 4, '#8a5a36');
  line(c, 404, 196, 404, 212, INK, 4);
  line(c, 538, 196, 538, 212, INK, 4);
  const jar = (x, fill) => {
    roundedRect(c, x, 150, 26, 36, 6, 'rgba(210,235,240,0.75)');
    roundedRect(c, x + 3, 162, 20, 21, 4, fill, null);
    roundedRect(c, x + 2, 144, 22, 9, 4, '#c95d63');
  };
  jar(398, '#7a4a2b');
  jar(500, '#d9a441');
  // Books; the tall middle spine changes colour on the twin. [shelf-book]
  const books = [[428, 140, 15, '#4e7fa0'], [444, 132, 17, alt('#c0392b', '#2e6fb0')], [462, 142, 14, '#5a9367'], [477, 136, 13, '#e0a458']];
  for (const [x, y, w, fill] of books) {
    roundedRect(c, x, y, w, 186 - y, 3, fill);
    line(c, x + 3, y + 8, x + w - 3, y + 8, 'rgba(255,248,234,0.8)', 2);
  }
  // Stacked cups at the shelf's right end.
  for (let i = 0; i < 3; i++) roundedRect(c, 524, 172 - i * 11, 22, 10, 3, ['#f6e8c8', '#a8c8bc', '#e8a7b8'][i]);
}

function paintPictureFrame(c) {
  roundedRect(c, 222, 196, 74, 62, 6, '#fff8ea', INK, 4);
  roundedRect(c, 230, 204, 58, 46, 4, '#f3d9b8', null);
  // A little coffee-cup still life.
  roundedRect(c, 246, 220, 28, 18, 5, '#c95d63');
  curve(c, 274, 224, 286, 228, 274, 234, INK, 3);
  ellipse(c, 260, 242, 20, 4, '#8a5a36');
  curve(c, 254, 214, 250, 208, 254, 202, 'rgba(59,42,32,0.55)', 2);
  curve(c, 266, 214, 262, 208, 266, 202, 'rgba(59,42,32,0.55)', 2);
  // Hanging plant beside the frame.
  line(c, 330, 186, 330, 206, INK, 2);
  polygon(c, [[312, 206], [348, 206], [340, 232], [320, 232]], '#c96f4a');
  sprig(c, 322, 208, 30, -14);
  sprig(c, 338, 208, 36, 12);
  sprig(c, 330, 208, 42, 0);
}

function paintWallPoster(c) {
  // "Fresh bread" poster and a rail of hanging mugs fill the middle wall.
  roundedRect(c, 224, 278, 76, 72, 6, '#f6e8c8', INK, 4);
  label(c, 'FRESH', 262, 296, 16, '#7a3b2b');
  label(c, 'BREAD', 262, 314, 16, '#7a3b2b');
  ellipse(c, 262, 334, 24, 11, '#e2a458');
  curve(c, 248, 328, 252, 334, 248, 340, 'rgba(95,61,34,0.8)', 2);
  curve(c, 262, 326, 266, 334, 262, 342, 'rgba(95,61,34,0.8)', 2);
  curve(c, 276, 328, 280, 334, 276, 340, 'rgba(95,61,34,0.8)', 2);
  line(c, 404, 228, 540, 228, INK, 4);
  const mugColours = ['#c95d63', '#4e7fa0', '#e0a458', '#5a9367', '#b5658a'];
  mugColours.forEach((colour, i) => {
    const x = 416 + i * 28;
    line(c, x + 8, 228, x + 8, 238, INK, 2.5);
    roundedRect(c, x, 238, 17, 15, 4, colour);
    curve(c, x + 17, 241, x + 23, 245, x + 17, 250, INK, 2.5);
  });
}

function paintStringLights(c) {
  for (const [x0, x1] of [[8, 196], [196, 380], [380, 556]]) {
    curve(c, x0, 16, (x0 + x1) / 2, 52, x1, 16, 'rgba(59,42,32,0.7)', 2);
    for (let i = 1; i < 6; i++) {
      const t = i / 6;
      const x = x0 + (x1 - x0) * t;
      const y = 16 + 36 * 2 * t * (1 - t) + 8;
      circle(c, x, y, 9, 'rgba(255,214,110,0.35)', null);
      circle(c, x, y, 4.5, '#ffd66e', INK, 1.5);
    }
  }
}

function paintHangingLamps(c, alt) {
  const lamp = (x, shade) => {
    line(c, x, 0, x, 44, INK, 3);
    polygon(c, [[x - 30, 78], [x + 30, 78], [x + 13, 44], [x - 13, 44]], shade);
    ellipse(c, x, 82, 22, 7, 'rgba(255,214,110,0.55)');
    circle(c, x, 80, 7, '#ffe9a8', INK, 2);
  };
  lamp(118, '#e0a458');
  lamp(290, alt('#2e7f86', '#e0654f')); // [lamp-shade]
  lamp(462, '#e0a458');
}

function paintCounter(c, alt) {
  // Counter body with panelled front.
  softShadow(c, 424, 502, 132, 12);
  roundedRect(c, 304, 356, 244, 142, 8, '#8a5a36');
  for (let i = 0; i < 3; i++) roundedRect(c, 320 + i * 76, 376, 60, 104, 6, '#a06a3e', INK, 2);
  roundedRect(c, 296, 344, 260, 18, 8, '#5f3d22');

  // Glass pastry case: croissants on the top shelf, muffins below.
  roundedRect(c, 314, 262, 142, 84, 10, 'rgba(205,232,240,0.5)', INK, 4);
  line(c, 318, 306, 452, 306, 'rgba(59,42,32,0.45)', 3);
  const croissant = (x, y) => {
    ellipse(c, x, y, 17, 10, '#e2a458');
    ellipse(c, x - 12, y + 2, 8, 7, '#cf8c3e');
    ellipse(c, x + 12, y + 2, 8, 7, '#cf8c3e');
    curve(c, x - 6, y - 8, x, y, x - 6, y + 8, 'rgba(95,61,34,0.7)', 2);
    curve(c, x + 6, y - 8, x, y, x + 6, y + 8, 'rgba(95,61,34,0.7)', 2);
  };
  croissant(342, 290);
  if (alt(true, false)) croissant(386, 290); // [croissant-count] — one of three
  croissant(430, 290);
  croissant(386, 324);
  const muffin = (x, top) => {
    polygon(c, [[x - 13, 340], [x + 13, 340], [x + 9, 320], [x - 9, 320]], '#e8dcc0');
    ellipse(c, x, 318, 15, 9, top);
    circle(c, x - 5, 314, 3, '#7a3b4f', null);
    circle(c, x + 6, 316, 3, '#7a3b4f', null);
  };
  muffin(340, '#b5654d');
  muffin(430, '#8a5a7a');
  // A shine streak on the glass.
  polygon(c, [[330, 268], [356, 268], [332, 340], [318, 340]], 'rgba(255,255,255,0.28)', null);

  // Espresso machine with portafilter, steam wand and two cups.
  roundedRect(c, 466, 272, 78, 74, 10, '#9aa5ad');
  roundedRect(c, 466, 272, 78, 20, 9, '#6e7a82');
  circle(c, 484, 282, 6, '#fff8ea');
  circle(c, 528, 282, 5, '#c0392b');
  roundedRect(c, 488, 300, 34, 12, 4, '#4c565e');
  line(c, 522, 306, 540, 314, INK, 5);
  line(c, 505, 312, 505, 326, '#6e4a2b', 4);
  roundedRect(c, 492, 326, 26, 16, 4, '#fff8ea');
  curve(c, 474, 312, 466, 330, 474, 342, '#4c565e', 4);
  ellipse(c, 505, 346, 34, 5, '#4c565e');
}

function paintCafeTables(c, alt) {
  const chair = (x, y, flip) => {
    roundedRect(c, x, y, 12, 52, 5, '#7a4a2b');
    roundedRect(c, x + (flip ? -34 : 10), y + 34, 36, 10, 5, '#8a5a36');
    line(c, x + (flip ? -28 : 16), y + 44, x + (flip ? -28 : 16), y + 84, INK, 5);
    line(c, x + 6, y + 44, x + 6, y + 84, INK, 5);
    roundedRect(c, x - 2, y + 12, 16, 8, 4, '#c95d63', INK, 2);
  };
  const table = (cx, cy, rx) => {
    softShadow(c, cx, cy + 92, rx + 16, 12);
    line(c, cx, cy + 8, cx, cy + 86, INK, 7);
    ellipse(c, cx, cy + 90, 34, 8, '#5f3d22');
    ellipse(c, cx, cy, rx, 17, '#fff3df');
    ellipse(c, cx, cy - 3, rx, 17, '#f8e7c8');
  };
  chair(38, 386, false);
  chair(196, 386, true);
  table(118, 412, 74);
  // Vase of three flowers; the middle bloom changes colour. [vase-flower]
  polygon(c, [[108, 404], [128, 404], [124, 376], [112, 376]], '#2e7f86');
  line(c, 118, 378, 102, 356, '#35663a', 3);
  line(c, 118, 378, 118, 350, '#35663a', 3);
  line(c, 118, 378, 136, 356, '#35663a', 3);
  flower(c, 100, 350, 13, '#e88ca0');
  flower(c, 118, 340, 15, alt('#d94f70', '#f2b84b'));
  flower(c, 138, 350, 13, '#e88ca0');
  // Cup, saucer, open book and a small cake on the big table.
  ellipse(c, 66, 408, 18, 6, '#a8c8bc');
  roundedRect(c, 54, 390, 24, 17, 5, '#4e7fa0');
  curve(c, 78, 394, 88, 398, 78, 404, INK, 3);
  polygon(c, [[142, 414], [168, 406], [168, 424], [142, 430]], '#fff8ea');
  polygon(c, [[168, 406], [194, 414], [194, 430], [168, 424]], '#f3ead2');
  line(c, 168, 406, 168, 424, INK, 2);
  ellipse(c, 168, 392, 16, 6, '#e8a7b8');
  roundedRect(c, 156, 378, 24, 13, 4, '#f6d8a8');
  circle(c, 168, 376, 5, '#c0392b');

  // Smaller second table with a teapot.
  chair(282, 424, true);
  table(238, 448, 52);
  ellipse(c, 230, 438, 23, 16, '#7fae9d');
  polygon(c, [[248, 434], [268, 422], [272, 430], [252, 444]], '#7fae9d');
  curve(c, 209, 428, 194, 436, 209, 448, INK, 5);
  ellipse(c, 230, 424, 13, 6, '#5d8a7a');
  circle(c, 230, 417, 5, '#33544a');
  ellipse(c, 222, 436, 6, 9, 'rgba(255,248,234,0.45)', null);
  roundedRect(c, 262, 434, 20, 14, 4, '#e0a458');
}

function paintRugAndStools(c) {
  ellipse(c, 128, 516, 118, 24, '#c95d63');
  ellipse(c, 128, 516, 92, 17, '#e8a37c', null);
  ellipse(c, 128, 516, 62, 11, '#f6d8a8', null);
  for (const x of [356, 452]) {
    softShadow(c, x, 528, 34, 7);
    ellipse(c, x, 500, 30, 10, '#c96f4a');
    ellipse(c, x, 496, 30, 10, '#e08a5f');
    line(c, x - 18, 504, x - 22, 530, INK, 5);
    line(c, x + 18, 504, x + 22, 530, INK, 5);
  }
  // A floor plant in the corner by the counter.
  polygon(c, [[268, 544], [300, 544], [294, 506], [274, 506]], '#b5654d');
  sprig(c, 278, 508, 52, -18);
  sprig(c, 290, 508, 62, 14);
  sprig(c, 284, 508, 72, -2);
}
