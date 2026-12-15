// differences.js — the planted differences, as data.
// Coordinates are in panel space (564 x 544). The scene painters in
// cafe-scene.js / garden-scene.js / harbor-scene.js draw the left panel
// with the first variant and the right ("twin") panel with the second,
// at exactly these spots, so hit-testing and painting can never drift.

export const PANEL_W = 564;
export const PANEL_H = 544;

export const LEVELS = [
  {
    id: 'cafe',
    title: 'Cozy Café',
    subtitle: 'Morning at the corner café',
    timeLimit: 150,
    hints: 3,
    differences: [
      { id: 'window-cat', x: 152, y: 216, r: 40, kind: 'missing object', note: 'the cat left the window sill' },
      { id: 'clock-hands', x: 488, y: 98, r: 42, kind: 'moved hands', note: 'the wall clock tells a different time' },
      { id: 'vase-flower', x: 118, y: 348, r: 38, kind: 'colour swap', note: 'the middle table flower changed colour' },
      { id: 'lamp-shade', x: 290, y: 66, r: 40, kind: 'colour swap', note: 'the middle lamp shade changed colour' },
      { id: 'croissant-count', x: 386, y: 292, r: 38, kind: 'count change', note: 'one croissant is gone from the case' },
      { id: 'menu-badge', x: 356, y: 118, r: 34, kind: 'pattern change', note: 'the menu badge lost its star' },
      { id: 'shelf-book', x: 452, y: 160, r: 36, kind: 'colour swap', note: 'one shelf book changed its spine' },
    ],
  },
  {
    id: 'garden',
    title: 'Garden Market',
    subtitle: 'Saturday stalls in full bloom',
    timeLimit: 180,
    hints: 3,
    differences: [
      { id: 'bunting-flag', x: 282, y: 80, r: 38, kind: 'colour swap', note: 'the middle bunting flag changed colour' },
      { id: 'missing-bird', x: 452, y: 140, r: 38, kind: 'count change', note: 'one bird flew away' },
      { id: 'apple-count', x: 112, y: 292, r: 40, kind: 'count change', note: 'an apple is missing from the crate' },
      { id: 'lemon-crate', x: 222, y: 386, r: 42, kind: 'colour swap', note: 'the lemons turned into limes' },
      { id: 'sunflower', x: 500, y: 408, r: 42, kind: 'missing object', note: 'a sunflower head is missing' },
      { id: 'watering-can', x: 228, y: 470, twinX: 336, twinY: 470, r: 52, kind: 'moved item', note: 'the watering can moved across the path' },
      { id: 'signpost-arrow', x: 282, y: 300, r: 40, kind: 'flipped sign', note: 'the signpost arrow points the other way' },
      { id: 'flower-bucket', x: 392, y: 386, r: 42, kind: 'colour swap', note: 'a flower bucket changed colour' },
      { id: 'tree-fruit', x: 82, y: 150, r: 40, kind: 'count change', note: 'a fruit vanished from the tree' },
    ],
  },
  {
    id: 'harbor',
    title: 'Night Harbor',
    subtitle: 'Lanterns, boats and a patient moon',
    timeLimit: 210,
    hints: 3,
    differences: [
      { id: 'moon-shape', x: 92, y: 84, r: 44, kind: 'shape change', note: 'the moon filled in' },
      { id: 'lighthouse-band', x: 492, y: 218, r: 42, kind: 'colour swap', note: 'a lighthouse band changed colour' },
      { id: 'lit-window', x: 126, y: 270, r: 38, kind: 'light change', note: 'one cottage window went dark' },
      { id: 'sail-stripe', x: 298, y: 300, r: 46, kind: 'pattern change', note: 'the big sail lost its stripe' },
      { id: 'mast-flag', x: 284, y: 195, r: 36, kind: 'colour swap', note: 'the mast flag changed colour' },
      { id: 'boat-lantern', x: 402, y: 348, r: 38, kind: 'colour swap', note: 'the small boat lantern changed colour' },
      { id: 'buoy-stripes', x: 96, y: 408, r: 40, kind: 'pattern change', note: 'the buoy stripes swapped' },
      { id: 'missing-gull', x: 352, y: 104, r: 38, kind: 'count change', note: 'one gull is missing' },
      { id: 'barrel-band', x: 452, y: 478, r: 42, kind: 'pattern change', note: 'a barrel lost its middle band' },
      { id: 'rope-coil', x: 196, y: 500, twinX: 248, twinY: 500, r: 46, kind: 'moved item', note: 'the rope coil moved along the dock' },
      { id: 'bright-star', x: 212, y: 70, r: 36, kind: 'missing object', note: 'the brightest star went out' },
    ],
  },
];

/** The unfound difference a click at panel (x, y) lands on, or null. */
export function differenceAt(level, foundIds, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const diff of level.differences) {
    if (foundIds.has(diff.id)) continue;
    const dist = Math.min(
      Math.hypot(x - diff.x, y - diff.y),
      diff.twinX === undefined ? Infinity : Math.hypot(x - diff.twinX, y - diff.twinY),
    );
    if (dist <= diff.r && dist < bestDist) { best = diff; bestDist = dist; }
  }
  return best;
}

/** True when (x, y) is on an already-found difference (a harmless re-click). */
export function alreadyFoundAt(level, foundIds, x, y) {
  return level.differences.some((diff) => foundIds.has(diff.id) && (
    Math.hypot(x - diff.x, y - diff.y) <= diff.r
    || (diff.twinX !== undefined && Math.hypot(x - diff.twinX, y - diff.twinY) <= diff.r)
  ));
}
