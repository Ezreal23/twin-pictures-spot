// harbor-scene.js — Level 3 "Night Harbor", painted from scratch.
// paintHarbor(c, side): side 0 original, side 1 twin; each `alt(a, b)`
// is one planted difference from differences.js.

import {
  INK, circle, curve, ellipse, label, line, paperGrain, polygon,
  roundedRect, seededRandom, softShadow, star, verticalGradient,
} from './paint.js';

export function paintHarbor(c, side) {
  const alt = (original, twin) => (side === 1 ? twin : original);

  // Night sky and sea.
  c.fillStyle = verticalGradient(c, 0, 330, [[0, '#1d2a52'], [0.7, '#2c4470'], [1, '#3a5a86']]);
  c.fillRect(0, 0, 564, 332);
  c.fillStyle = verticalGradient(c, 332, 544, [[0, '#274b73'], [1, '#16324f']]);
  c.fillRect(0, 332, 564, 212);
  paintStars(c, alt);
  paintMoon(c, alt);
  paintGulls(c, alt);
  paintCottages(c, alt);
  paintLighthouse(c, alt);
  paintSeaSparkle(c);
  paintDistantShip(c);
  paintSailboat(c, alt);
  paintSmallBoat(c, alt);
  paintBuoy(c, alt);
  paintDock(c, alt);
  paperGrain(c, 564, 544, 4404, 'rgba(255,255,255,0.05)', 180);
}

function paintStars(c, alt) {
  const rand = seededRandom(5505);
  for (let i = 0; i < 90; i++) {
    const x = rand() * 564;
    const y = rand() * 300;
    const r = 1 + rand() * 1.8;
    circle(c, x, y, r, `rgba(255,246,214,${0.45 + rand() * 0.55})`, null);
  }
  // One extra-bright star with sparkle points — gone on the twin. [bright-star]
  if (alt(true, false)) {
    star(c, 212, 70, 15, '#fff3c4', null);
    line(c, 212, 44, 212, 96, 'rgba(255,243,196,0.65)', 2.5);
    line(c, 186, 70, 238, 70, 'rgba(255,243,196,0.65)', 2.5);
  }
  star(c, 392, 52, 9, '#ffe9a8', null);
  star(c, 150, 140, 8, '#ffe9a8', null);
}

function paintMoon(c, alt) {
  circle(c, 92, 84, 52, 'rgba(255,233,168,0.18)', null);
  circle(c, 92, 84, 38, '#f6e3ac');
  // Crescent on the original, full moon on the twin. [moon-shape]
  if (alt(true, false)) {
    circle(c, 112, 72, 33, '#24365e', null);
  } else {
    circle(c, 80, 72, 7, '#e3cd8f', null);
    circle(c, 104, 96, 9, '#e3cd8f', null);
    circle(c, 88, 104, 5, '#e3cd8f', null);
  }
  // Sleepy face on the lit part.
  curve(c, 66, 84, 72, 90, 78, 84, '#8a6f3c', 3);
  curve(c, 70, 100, 76, 105, 83, 100, '#8a6f3c', 3);
  circle(c, 64, 94, 5, 'rgba(232,140,160,0.7)', null);
}

function paintGulls(c, alt) {
  const gull = (x, y, s) => {
    curve(c, x - 16 * s, y, x - 6 * s, y - 10 * s, x, y - 2 * s, '#dfe9f5', 3.5);
    curve(c, x, y - 2 * s, x + 6 * s, y - 10 * s, x + 16 * s, y, '#dfe9f5', 3.5);
  };
  gull(316, 128, 1);
  gull(392, 148, 0.8);
  if (alt(true, false)) gull(352, 104, 1.15); // [missing-gull]
}

function paintCottages(c, alt) {
  // A headland with three lit cottages on the left.
  polygon(c, [[0, 344], [0, 292], [90, 268], [196, 292], [228, 344]], '#22334f', null);
  const cottage = (x, y, w, roof, windows) => {
    roundedRect(c, x, y, w, 52, 4, '#3d5478');
    polygon(c, [[x - 8, y + 4], [x + w / 2, y - 30], [x + w + 8, y + 4]], roof);
    roundedRect(c, x + w - 18, y - 26, 11, 22, 3, '#5a6b84');
    for (const [dx, lit] of windows) {
      roundedRect(c, x + dx, y + 16, 17, 21, 3, lit ? '#ffd66e' : '#1d2a44');
      line(c, x + dx + 8.5, y + 16, x + dx + 8.5, y + 37, INK, 2);
    }
    roundedRect(c, x + w / 2 - 9, y + 26, 18, 26, 6, '#2c4470');
    circle(c, x + w / 2 + 4, y + 40, 2.5, '#ffd66e', null);
  };
  cottage(22, 262, 74, '#8a4a52', [[10, true], [46, true]]);
  // The middle cottage's left window goes dark on the twin. [lit-window]
  cottage(106, 244, 80, '#6e4a6e', [[12, alt(true, false)], [50, true]]);
  cottage(192, 272, 62, '#4a6e6e', [[10, true], [36, true]]);
  // String lights sagging between the cottages.
  curve(c, 30, 252, 110, 282, 196, 258, 'rgba(255,214,110,0.5)', 2);
  for (let i = 1; i < 7; i++) {
    const t = i / 7;
    const x = 30 + 166 * t;
    const y = 252 + 34 * 2 * t * (1 - t) + 6 * t + 5;
    circle(c, x, y, 4, '#ffd66e', null);
  }
  // Pine silhouettes.
  const pine = (x, y, s) => {
    line(c, x, y, x, y - 16 * s, '#16263e', 5);
    polygon(c, [[x - 16 * s, y - 12 * s], [x + 16 * s, y - 12 * s], [x, y - 44 * s]], '#1e3a34', null);
    polygon(c, [[x - 12 * s, y - 30 * s], [x + 12 * s, y - 30 * s], [x, y - 58 * s]], '#265046', null);
  };
  pine(14, 300, 1);
  pine(262, 318, 0.85);
  pine(282, 326, 0.65);
}

function paintLighthouse(c, alt) {
  // Rocky point and the lighthouse on the right.
  polygon(c, [[420, 360], [452, 316], [520, 306], [564, 330], [564, 366]], '#2c3e5c', null);
  polygon(c, [[452, 330], [492, 312], [532, 332], [510, 352], [466, 352]], '#3d5478', null);
  // Light beam sweeping left across the water.
  polygon(c, [[492, 128], [238, 196], [252, 252], [492, 150]], 'rgba(255,233,168,0.16)', null);
  // Tapered tower with bands; the middle band changes colour. [lighthouse-band]
  const band = (y0, y1, fill) => {
    const t0 = (y0 - 150) / 168;
    const t1 = (y1 - 150) / 168;
    polygon(c, [
      [492 - 17 - 13 * t0, y0], [492 + 17 + 13 * t0, y0],
      [492 + 17 + 13 * t1, y1], [492 - 17 - 13 * t1, y1],
    ], fill);
  };
  band(150, 196, '#f3ead2');
  band(196, 240, alt('#d94f4f', '#2e8f86'));
  band(240, 282, '#f3ead2');
  band(282, 318, '#d94f4f');
  roundedRect(c, 484, 252, 16, 22, 7, '#ffd66e');
  roundedRect(c, 482, 286, 20, 32, 8, '#33506b');
  // Lamp room and cap.
  roundedRect(c, 468, 140, 48, 12, 5, '#33506b');
  roundedRect(c, 474, 110, 36, 32, 6, '#ffd66e');
  line(c, 486, 110, 486, 142, INK, 3);
  line(c, 498, 110, 498, 142, INK, 3);
  circle(c, 492, 126, 9, '#fff3c4', null);
  polygon(c, [[466, 112], [518, 112], [492, 84]], '#8a4a52');
  circle(c, 492, 80, 5, '#f2b84b');
}

function paintSeaSparkle(c) {
  const rand = seededRandom(6606);
  for (let i = 0; i < 46; i++) {
    const x = 16 + rand() * 532;
    const y = 344 + rand() * 118;
    const w = 12 + rand() * 30;
    curve(c, x, y, x + w / 2, y - 5, x + w, y, `rgba(168,216,240,${0.25 + rand() * 0.4})`, 2.5);
  }
  // Moon glitter path under the moon.
  for (let i = 0; i < 12; i++) {
    const y = 348 + i * 10;
    const w = 26 + i * 5;
    line(c, 92 - w / 2 + (i % 3 - 1) * 9, y, 92 + w / 2 + (i % 3 - 1) * 9, y, 'rgba(246,227,172,0.5)', 3);
  }
  // Lighthouse reflection.
  for (let i = 0; i < 8; i++) {
    const y = 362 + i * 11;
    line(c, 468 + (i % 2) * 12, y, 516 - (i % 2) * 8, y, 'rgba(255,214,110,0.4)', 3);
  }
}

function paintDistantShip(c) {
  // A tiny ship on the horizon, left of the sailboat.
  polygon(c, [[150, 352], [196, 352], [186, 364], [160, 364]], '#22334f', null);
  line(c, 173, 318, 173, 352, '#22334f', 4);
  polygon(c, [[177, 322], [177, 350], [194, 350]], 'rgba(223,233,245,0.75)', null);
  polygon(c, [[169, 328], [169, 350], [154, 350]], 'rgba(223,233,245,0.55)', null);
  circle(c, 173, 314, 3.5, '#ffd66e', null);
  line(c, 156, 372, 192, 372, 'rgba(168,216,240,0.4)', 2.5);
}

function paintSailboat(c, alt) {
  softShadow(c, 268, 398, 92, 10, 0.25);
  // Mast and rigging.
  line(c, 268, 186, 268, 366, '#5f3d22', 6);
  line(c, 268, 192, 196, 362, 'rgba(223,233,245,0.55)', 2);
  line(c, 268, 192, 344, 362, 'rgba(223,233,245,0.55)', 2);
  // Pennant at the masthead changes colour. [mast-flag]
  polygon(c, [[268, 186], [302, 194], [268, 204]], alt('#e0654f', '#4e9a8f'));
  // Main sail with a bold stripe — plain on the twin. [sail-stripe]
  polygon(c, [[276, 210], [276, 352], [344, 352]], '#f6ecd8');
  if (alt(true, false)) {
    polygon(c, [[276, 282], [312, 282], [330, 318], [276, 318]], '#e0654f', null);
  }
  curve(c, 276, 240, 306, 290, 330, 344, 'rgba(59,42,32,0.35)', 2);
  // Fore sail.
  polygon(c, [[260, 222], [260, 352], [202, 352]], '#e8dcc0');
  polygon(c, [[260, 300], [232, 300], [218, 330], [260, 330]], '#4e7fa0', null);
  // Hull, cabin and portholes.
  polygon(c, [[188, 356], [356, 356], [330, 392], [216, 392]], '#8a4a3a');
  line(c, 188, 356, 356, 356, '#f2b84b', 5);
  roundedRect(c, 238, 330, 58, 28, 6, '#a06a3e');
  for (const x of [228, 258, 288, 316]) circle(c, x, 374, 7, '#ffd66e');
  // A cat silhouette sitting on the bow.
  ellipse(c, 206, 348, 13, 10, '#22304a', null);
  circle(c, 198, 334, 9, '#22304a', null);
  polygon(c, [[192, 328], [193, 318], [200, 326]], '#22304a', null);
  polygon(c, [[202, 326], [208, 318], [209, 328]], '#22304a', null);
  curve(c, 218, 352, 230, 346, 228, 334, '#22304a', 4);
}

function paintSmallBoat(c, alt) {
  softShadow(c, 404, 404, 62, 8, 0.25);
  line(c, 402, 300, 402, 372, '#5f3d22', 5);
  polygon(c, [[408, 306], [408, 366], [444, 366]], '#dfe9f5');
  polygon(c, [[396, 314], [396, 366], [366, 366]], '#b9cfe4');
  // Stern lantern: amber, or green on the twin. [boat-lantern]
  line(c, 402, 300, 402, 322, INK, 2.5);
  circle(c, 402, 348, 20, alt('rgba(255,214,110,0.35)', 'rgba(110,230,160,0.35)'), null);
  roundedRect(c, 390, 334, 24, 28, 8, alt('#f2b84b', '#4ec97e'));
  circle(c, 402, 348, 6, '#fff3c4', null);
  polygon(c, [[344, 372], [462, 372], [440, 400], [366, 400]], '#33506b');
  line(c, 344, 372, 462, 372, '#e8dcc0', 4);
  for (const x of [382, 404, 426]) circle(c, x, 386, 5.5, '#ffd66e', INK, 2);
  // Crates of fish in the boat.
  roundedRect(c, 352, 352, 34, 20, 4, '#a06a3e');
  ellipse(c, 369, 350, 13, 6, '#9fc6d8');
  polygon(c, [[380, 350], [390, 344], [390, 356]], '#9fc6d8');
}

function paintBuoy(c, alt) {
  // Striped buoy bobbing left of the sailboat; stripes swap. [buoy-stripes]
  ellipse(c, 96, 440, 40, 8, 'rgba(168,216,240,0.35)');
  const top = alt('#d94f4f', '#f3ead2');
  const mid = alt('#f3ead2', '#d94f4f');
  polygon(c, [[78, 438], [114, 438], [106, 410], [86, 410]], mid);
  polygon(c, [[86, 410], [106, 410], [101, 388], [91, 388]], top);
  circle(c, 96, 380, 8, '#ffd66e');
  line(c, 96, 388, 96, 372, INK, 3);
  star(c, 96, 424, 8, alt('#d94f4f', '#f3ead2'), null);
}

function paintDock(c, alt) {
  // Wooden dock across the foreground.
  c.fillStyle = '#6e4a2e'; c.fillRect(0, 462, 564, 82);
  for (let x = 0; x < 564; x += 47) line(c, x, 462, x - 10, 544, 'rgba(30,18,10,0.55)', 3);
  line(c, 0, 462, 564, 462, '#a06a3e', 6);
  line(c, 0, 500, 564, 500, 'rgba(30,18,10,0.35)', 2);
  // Mooring posts with rope.
  for (const x of [40, 300, 536]) {
    roundedRect(c, x, 428, 16, 48, 6, '#4c3220');
    ellipse(c, x + 8, 430, 9, 5, '#7a5636');
  }
  curve(c, 48, 448, 170, 478, 300, 448, '#c9b18a', 4);
  curve(c, 308, 448, 420, 478, 536, 448, '#c9b18a', 4);
  // Dock lantern posts.
  const lanternPost = (x) => {
    line(c, x, 470, x, 396, '#22304a', 6);
    circle(c, x, 386, 24, 'rgba(255,214,110,0.3)', null);
    roundedRect(c, x - 13, 372, 26, 30, 8, '#f2b84b');
    circle(c, x, 387, 7, '#fff3c4', null);
    polygon(c, [[x - 17, 374], [x + 17, 374], [x, 358]], '#33506b');
  };
  lanternPost(140);
  lanternPost(428);
  // Barrels; one loses its middle iron band on the twin. [barrel-band]
  const barrel = (x, y, bands) => {
    ellipse(c, x, y, 26, 9, '#a06a3e');
    polygon(c, [[x - 26, y], [x + 26, y], [x + 22, y + 52], [x - 22, y + 52]], '#8a5a36');
    ellipse(c, x, y + 52, 22, 7, '#6e4526');
    for (const by of bands) curve(c, x - 25, y + by, x, y + by + 7, x + 25, y + by, '#3d3d46', 5);
  };
  barrel(452, 452, alt([10, 28, 44], [10, 44]));
  barrel(502, 460, [10, 28, 44]);
  // Crates with a fish sign.
  roundedRect(c, 330, 478, 62, 52, 6, '#a06a3e');
  line(c, 330, 478, 392, 530, 'rgba(59,42,32,0.5)', 3);
  line(c, 392, 478, 330, 530, 'rgba(59,42,32,0.5)', 3);
  roundedRect(c, 344, 440, 48, 40, 6, '#b57e4c');
  ellipse(c, 368, 460, 15, 7, '#f3ead2', null);
  polygon(c, [[382, 460], [392, 453], [392, 467]], '#f3ead2', null);
  circle(c, 358, 458, 2.5, INK, null);
  // Anchor leaning on a crate.
  line(c, 84, 470, 84, 522, '#9aa5ad', 6);
  circle(c, 84, 464, 8, null, '#9aa5ad', 4);
  line(c, 64, 482, 104, 482, '#9aa5ad', 5);
  curve(c, 58, 506, 84, 534, 110, 506, '#9aa5ad', 6);
  polygon(c, [[58, 506], [48, 492], [66, 494]], '#9aa5ad', null);
  polygon(c, [[110, 506], [120, 492], [102, 494]], '#9aa5ad', null);
  // Coil of rope: left of the lantern post, or right of it. [rope-coil]
  paintRopeCoil(c, alt(196, 248), 500);
  // A gull asleep on the middle post.
  ellipse(c, 308, 420, 16, 10, '#dfe9f5');
  circle(c, 322, 412, 8, '#dfe9f5');
  polygon(c, [[329, 412], [340, 415], [329, 418]], '#f2b84b', null);
  curve(c, 296, 418, 306, 410, 318, 418, '#9fb8cc', 3);
}

function paintRopeCoil(c, x, y) {
  ellipse(c, x, y + 22, 34, 10, 'rgba(20,12,6,0.3)');
  for (const [rx, ry, dy] of [[32, 12, 14], [26, 10, 6], [19, 8, -2]]) {
    ellipse(c, x, y + dy, rx, ry, null, '#c9b18a', 6);
  }
  curve(c, x + 28, y + 16, x + 52, y + 24, x + 66, y + 14, '#c9b18a', 5);
}
