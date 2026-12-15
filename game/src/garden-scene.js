// garden-scene.js — Level 2 "Garden Market", painted from scratch.
// paintGarden(c, side): side 0 original, side 1 twin; each `alt(a, b)`
// is one planted difference from differences.js.

import {
  INK, circle, curve, ellipse, flower, label, line, paperGrain, polygon,
  roundedRect, seededRandom, softShadow, sprig, verticalGradient,
} from './paint.js';

export function paintGarden(c, side) {
  const alt = (original, twin) => (side === 1 ? twin : original);

  // Sky, sun, clouds and rolling hills.
  c.fillStyle = verticalGradient(c, 0, 544, [[0, '#a8dcf0'], [0.45, '#d8f0e2'], [1, '#f6ecc8']]);
  c.fillRect(0, 0, 564, 544);
  circle(c, 508, 62, 34, 'rgba(255,214,110,0.45)', null);
  circle(c, 508, 62, 25, '#ffd66e');
  const cloud = (x, y, s) => {
    ellipse(c, x, y, 42 * s, 16 * s, '#ffffff');
    ellipse(c, x - 26 * s, y + 5 * s, 28 * s, 12 * s, '#ffffff');
    ellipse(c, x + 28 * s, y + 5 * s, 30 * s, 13 * s, '#ffffff');
  };
  cloud(120, 58, 1);
  cloud(340, 42, 0.8);
  cloud(486, 104, 0.55);
  polygon(c, [[0, 252], [0, 196], [130, 156], [270, 206], [400, 164], [564, 214], [564, 252]], '#9ccb8e', null);
  polygon(c, [[0, 272], [0, 228], [170, 196], [330, 238], [470, 204], [564, 236], [564, 272]], '#7fb873', null);
  // Meadow and the market path.
  c.fillStyle = '#8fce7e'; c.fillRect(0, 262, 564, 282);
  polygon(c, [[238, 544], [282, 356], [326, 544]], '#e8d3a2', null);
  const rand = seededRandom(2202);
  for (let i = 0; i < 9; i++) {
    ellipse(c, 258 + rand() * 48, 392 + i * 17, 15, 6, '#d9bf8a');
  }
  paintBirds(c, alt);
  paintBunting(c, alt);
  paintTree(c, alt);
  paintFence(c);
  paintFruitStall(c, alt);
  paintFlowerStall(c, alt);
  paintSignpost(c, alt);
  paintForeground(c, alt);
  paperGrain(c, 564, 544, 2202, 'rgba(50,90,40,0.06)');
}

function paintBirds(c, alt) {
  const bird = (x, y, s) => {
    curve(c, x - 14 * s, y, x - 5 * s, y - 9 * s, x, y, '#33506b', 3);
    curve(c, x, y, x + 5 * s, y - 9 * s, x + 14 * s, y, '#33506b', 3);
  };
  bird(322, 116, 1);
  bird(404, 128, 0.85);
  if (alt(true, false)) bird(452, 140, 1.15); // [missing-bird]
  bird(262, 132, 0.8);
}

function paintBunting(c, alt) {
  line(c, 24, 36, 24, 150, INK, 4);
  line(c, 540, 36, 540, 150, INK, 4);
  curve(c, 24, 40, 282, 96, 540, 40, 'rgba(59,42,32,0.75)', 2.5);
  const colours = ['#e0654f', '#f2b84b', '#4e9a8f', '#e88ca0', '#f2b84b', '#7a9cc6', '#e0654f', '#4e9a8f', '#e88ca0'];
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const x = 24 + 516 * t;
    const y = 40 + 112 * t * (1 - t);
    // The middle flag swaps yellow for purple on the twin. [bunting-flag]
    const fill = i === 4 ? alt('#f2b84b', '#8a6fc9') : colours[i];
    polygon(c, [[x - 17, y], [x + 17, y], [x, y + 34]], fill);
  }
}

function paintTree(c, alt) {
  // Big apple tree on the left.
  polygon(c, [[66, 300], [82, 196], [98, 196], [104, 300]], '#7a4a2b');
  curve(c, 84, 226, 52, 196, 38, 164, '#7a4a2b', 9);
  curve(c, 88, 216, 118, 192, 132, 162, '#7a4a2b', 8);
  const blobs = [[52, 150, 42], [104, 128, 48], [142, 166, 38], [78, 104, 40], [124, 96, 34]];
  for (const [x, y, r] of blobs) circle(c, x, y, r, '#5da85e');
  for (const [x, y, r] of blobs) circle(c, x - 8, y - 10, r * 0.55, '#74c06e', null);
  const fruit = [[48, 138], [104, 112], [138, 158], [70, 182], [122, 84], [158, 132]];
  for (const [x, y] of fruit) circle(c, x, y, 8, '#d94f4f');
  if (alt(true, false)) circle(c, 82, 150, 9, '#d94f4f'); // [tree-fruit]
  // A swing hanging from the low branch.
  line(c, 38, 164, 34, 238, INK, 2.5);
  line(c, 62, 176, 62, 238, INK, 2.5);
  roundedRect(c, 24, 238, 48, 9, 4, '#a06a3e');
}

function paintFence(c) {
  for (let x = 150; x < 540; x += 44) {
    if (x > 240 && x < 330) continue; // the path gate
    polygon(c, [[x, 292], [x + 9, 278], [x + 18, 292], [x + 18, 330], [x, 330]], '#f3ead2');
  }
  line(c, 146, 304, 540, 304, '#d9c9a2', 6);
  line(c, 146, 322, 540, 322, '#d9c9a2', 6);
}

function stallFrame(c, x, canopyA, canopyB) {
  // Posts, striped canopy with a scalloped valance, and a counter.
  line(c, x + 14, 208, x + 14, 404, INK, 7);
  line(c, x + 206, 208, x + 206, 404, INK, 7);
  for (let i = 0; i < 7; i++) {
    const sx = x - 6 + i * 34;
    polygon(c, [[sx, 212], [sx + 18, 158], [sx + 52, 158], [sx + 34, 212]], i % 2 ? canopyB : canopyA);
  }
  for (let i = 0; i < 7; i++) {
    ellipse(c, x + 11 + i * 34, 214, 17, 10, i % 2 ? canopyB : canopyA);
  }
  roundedRect(c, x, 356, 220, 16, 6, '#8a5a36');
  roundedRect(c, x + 8, 372, 204, 52, 6, '#a06a3e');
  for (let i = 0; i < 4; i++) roundedRect(c, x + 20 + i * 50, 380, 38, 36, 5, '#8a5a36', INK, 2);
}

function crate(c, x, y, fruit, positions, leafy = true) {
  roundedRect(c, x, y, 92, 44, 6, '#c98d54');
  line(c, x + 4, y + 15, x + 88, y + 15, 'rgba(59,42,32,0.45)', 3);
  line(c, x + 4, y + 30, x + 88, y + 30, 'rgba(59,42,32,0.45)', 3);
  for (const [fx, fy] of positions) {
    circle(c, x + fx, y + fy, 13, fruit);
    ellipse(c, x + fx - 4, y + fy - 5, 4, 3, 'rgba(255,255,255,0.55)', null);
    if (leafy) ellipse(c, x + fx + 7, y + fy - 12, 7, 4, '#4e9a51', INK, 1.5);
  }
}

function paintFruitStall(c, alt) {
  softShadow(c, 150, 432, 128, 13);
  stallFrame(c, 40, '#e0654f', '#fff3df');
  roundedRect(c, 92, 172, 116, 30, 15, '#fff8ea');
  label(c, 'ORCHARD', 150, 188, 19, '#7a3b2b');
  // Apple crate: six apples, five on the twin. [apple-count]
  const apples = [[24, -6], [52, -10], [78, -6], [36, -24], [64, -26]];
  if (alt(true, false)) apples.push([46, -40]);
  crate(c, 66, 316, '#d94f4f', apples);
  // Pears beside them.
  crate(c, 164, 316, '#b5cc6e', [[24, -6], [52, -10], [78, -6], [38, -24], [66, -24]]);
  // Lemons below — or limes on the twin. [lemon-crate]
  crate(c, 176, 402, alt('#f2d24b', '#8fbf4d'), [[24, -6], [52, -10], [78, -6], [38, -24], [66, -24]], false);
  // Jam jars and a hanging scale on the counter.
  for (let i = 0; i < 3; i++) {
    roundedRect(c, 52 + i * 30, 326, 22, 30, 6, ['#c94f6d', '#e08a3c', '#8a6fc9'][i]);
    roundedRect(c, 54 + i * 30, 320, 18, 8, 3, '#f6d8a8');
  }
  line(c, 238, 222, 238, 262, INK, 3);
  line(c, 214, 262, 262, 262, INK, 4);
  polygon(c, [[202, 286], [226, 286], [214, 262]], '#d9b98a');
  polygon(c, [[250, 286], [274, 286], [262, 262]], '#d9b98a');
  circle(c, 214, 278, 9, '#e0654f');
  circle(c, 262, 278, 7, '#9aa5ad');
  // Price tags.
  for (const [x, y, t] of [[96, 368, '2'], [196, 368, '3']]) {
    roundedRect(c, x, y, 30, 22, 4, '#fff8ea');
    label(c, t, x + 15, y + 12, 15, '#7a3b2b');
  }
}

function paintFlowerStall(c, alt) {
  softShadow(c, 426, 432, 128, 13);
  stallFrame(c, 316, '#4e9a8f', '#fff3df');
  roundedRect(c, 372, 172, 108, 30, 15, '#fff8ea');
  label(c, 'BLOOMS', 426, 188, 19, '#1f5a50');
  const bucket = (x, y, fill, blooms) => {
    polygon(c, [[x, y], [x + 56, y], [x + 48, y + 52], [x + 8, y + 52]], fill);
    line(c, x + 4, y + 16, x + 52, y + 16, 'rgba(59,42,32,0.4)', 3);
    for (const [dx, dy, colour] of blooms) {
      line(c, x + 28, y + 4, x + dx, y + dy + 8, '#35663a', 3);
      flower(c, x + dx, y + dy, 13, colour);
    }
  };
  bucket(336, 304, '#7a9cc6', [[10, -26, '#e88ca0'], [28, -38, '#d94f70'], [46, -26, '#f2b84b']]);
  // This bucket changes colour on the twin. [flower-bucket]
  bucket(364, 362, alt('#2e7f86', '#c96f4a'), [[10, -26, '#b79ce0'], [28, -40, '#e88ca0'], [46, -26, '#ffffff']]);
  bucket(452, 304, '#e0a458', [[10, -26, '#f28c5f'], [28, -38, '#d94f4f'], [46, -26, '#f2d24b']]);
  bucket(452, 362, '#5a9367', [[10, -26, '#ffffff'], [28, -40, '#f2b84b'], [46, -26, '#e88ca0']]);
  // Potted herbs along the counter front.
  for (let i = 0; i < 3; i++) {
    polygon(c, [[330 + i * 34, 424], [356 + i * 34, 424], [351 + i * 34, 446], [335 + i * 34, 446]], '#c96f4a');
    sprig(c, 343 + i * 34, 426, 30, i % 2 ? 8 : -8);
  }
  // A lantern hanging from the canopy corner.
  line(c, 522, 214, 522, 238, INK, 3);
  roundedRect(c, 508, 238, 28, 36, 8, '#f2b84b');
  circle(c, 522, 256, 8, '#ffe9a8', null);
}

function paintSignpost(c, alt) {
  line(c, 282, 268, 282, 392, '#7a4a2b', 9);
  circle(c, 282, 264, 8, '#a06a3e');
  // The top arrow flips direction on the twin. [signpost-arrow]
  const dir = alt(1, -1);
  polygon(c, [
    [282 - 44 * dir, 282], [282 + 34 * dir, 282], [282 + 52 * dir, 294],
    [282 + 34 * dir, 306], [282 - 44 * dir, 306],
  ], '#f3ead2');
  label(c, 'MARKET', 282 - 4 * dir, 295, 13, '#7a3b2b');
  polygon(c, [[326, 318], [246, 318], [228, 330], [246, 342], [326, 342]], '#e8d3a2');
  label(c, 'ORCHARD', 282, 331, 12, '#7a3b2b');
  sprig(c, 262, 394, 26, -10);
  sprig(c, 302, 394, 30, 10);
}

function paintForeground(c, alt) {
  // Sunflowers at the right; one head is missing on the twin. [sunflower]
  const sunflower = (x, y, head = true) => {
    curve(c, x, 544, x + 6, y + 60, x, y + 16, '#35663a', 6);
    ellipse(c, x - 18, y + 64, 20, 9, '#4e9a51');
    ellipse(c, x + 18, y + 88, 20, 9, '#5da85e');
    if (!head) return;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ellipse(c, x + Math.cos(a) * 24, y + Math.sin(a) * 24, 13, 7, '#f2b84b', INK, 2);
    }
    circle(c, x, y, 17, '#7a4a2b');
    for (const [dx, dy] of [[-6, -4], [5, -6], [0, 5], [-7, 6], [8, 4]]) {
      circle(c, x + dx, y + dy, 2.4, '#4c2e1a', null);
    }
  };
  sunflower(452, 448);
  sunflower(500, 408, alt(true, false));
  sunflower(538, 462);
  // Tulips and grass tufts along the bottom.
  const rand = seededRandom(3303);
  const tulipColours = ['#d94f70', '#f2b84b', '#e88ca0', '#b79ce0'];
  for (let i = 0; i < 14; i++) {
    const x = 18 + rand() * 528;
    if (x > 238 && x < 330) continue;
    const y = 492 + rand() * 40;
    line(c, x, y + 26, x, y + 6, '#35663a', 3);
    polygon(c, [[x - 8, y + 8], [x - 8, y - 8], [x - 3, y], [x, y - 12], [x + 3, y], [x + 8, y - 8], [x + 8, y + 8]], tulipColours[i % 4]);
  }
  for (let i = 0; i < 26; i++) {
    const x = 12 + rand() * 540;
    const y = 452 + rand() * 84;
    curve(c, x, y, x - 4, y - 14, x - 9, y - 20, '#4e9a51', 2.5);
    curve(c, x, y, x + 3, y - 16, x + 8, y - 22, '#5da85e', 2.5);
  }
  // A crate of pumpkins bottom-left, carrot bunch and pots beside it.
  crate(c, 36, 486, '#e08a3c', [[26, -8], [62, -12]], false);
  crate(c, 124, 500, '#e07b39', [[26, -6], [52, -10], [76, -6]], false);
  for (const dx of [150, 176, 202]) {
    sprig(c, dx, 494, 24, dx % 3 === 0 ? 8 : -8);
  }
  // The watering can sits left of the path — or right of it. [watering-can]
  paintWateringCan(c, alt(228, 336), 470);
}

function paintWateringCan(c, x, y) {
  softShadow(c, x, y + 34, 42, 8);
  roundedRect(c, x - 30, y - 22, 60, 52, 12, '#4e9a8f');
  polygon(c, [[x - 30, y - 6], [x - 62, y - 30], [x - 52, y - 40], [x - 26, y - 20]], '#4e9a8f');
  ellipse(c, x - 58, y - 36, 12, 7, '#2e6f66');
  curve(c, x + 30, y - 14, x + 54, y + 2, x + 30, y + 22, '#2e6f66', 7);
  curve(c, x - 16, y - 22, x, y - 44, x + 18, y - 22, '#2e6f66', 6);
  circle(c, x, y + 4, 11, '#f2b84b');
  flower(c, x, y + 4, 9, '#e88ca0');
}
