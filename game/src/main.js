// main.js — Twin Pictures game state and rules.
// Three hand-painted picture pairs (Cozy Café, Garden Market, Night
// Harbor) hide 7, 9 and 11 differences. Mark them on either panel before
// the clock runs out: wrong taps cost 10 seconds and a strike, hints
// pulse around a hiding spot for 15 seconds, and finishing earns stars.

import { SoundBank } from './audio.js';
import { LEVELS, alreadyFoundAt, differenceAt } from './differences.js';
import { HINT_BUTTON, LEVEL_BUTTONS, PAUSE_BUTTON, pointInRect } from './hud.js';
import { attachInput, moveCrosshair, panelAt } from './input.js';
import { renderFrame } from './render.js';
import { applyShotState } from './shots.js';

const WRONG_TIME_PENALTY = 10;
const HINT_TIME_COST = 15;
const MAX_STRIKES = 5;
const PARTICLE_COLOURS = ['#f2b84b', '#5ec97e', '#e88ca0', '#7a9cc6', '#fff3c4'];

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');
const sound = new SoundBank();

const state = {
  levelIndex: 0,
  found: new Set(),
  foundAt: new Map(),
  score: 0,
  strikes: 0,
  hintsLeft: LEVELS[0].hints,
  timeLeft: LEVELS[0].timeLimit,
  phase: 'playing', // playing | paused | complete | timeup
  stars: 0,
  completedLevels: new Set(),
  hover: null,
  crosshair: { panel: 1, x: 282, y: 272, visible: false },
  hintPulse: null,
  wrongFlash: null,
  shakeUntil: 0,
  message: '',
  messageUntil: 0,
  particles: [],
  floaters: [],
  frozen: false,
  lastTickSecond: -1,
};

function level() {
  return LEVELS[state.levelIndex];
}

function announce(text) {
  statusLine.textContent = text;
}

function showMessage(text, now, ms = 2400) {
  state.message = text;
  state.messageUntil = now + ms;
  announce(text);
}

function startLevel(index, now) {
  state.levelIndex = index;
  state.found = new Set();
  state.foundAt = new Map();
  state.strikes = 0;
  state.hintsLeft = level().hints;
  state.timeLeft = level().timeLimit;
  state.phase = 'playing';
  state.stars = 0;
  state.hintPulse = null;
  state.wrongFlash = null;
  state.particles = [];
  state.floaters = [];
  state.lastTickSecond = -1;
  showMessage(
    `Level ${index + 1} · ${level().title} — find ${level().differences.length} differences!`,
    now,
    3000,
  );
}

function burstParticles(panel, x, y, now) {
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2 + (i % 3) * 0.2;
    const speed = 60 + (i % 5) * 22;
    state.particles.push({
      panel, x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 30,
      colour: PARTICLE_COLOURS[i % PARTICLE_COLOURS.length],
      born: now,
    });
  }
}

function markSpot(panel, x, y, now) {
  if (state.phase !== 'playing') return;
  const diff = differenceAt(level(), state.found, x, y);
  if (diff) {
    state.found.add(diff.id);
    state.foundAt.set(diff.id, now);
    state.score += 100;
    if (state.hintPulse && state.hintPulse.diff.id === diff.id) state.hintPulse = null;
    burstParticles(panel, x, y, now);
    burstParticles(1 - panel, panel === 1 && diff.twinX !== undefined ? diff.x : (diff.twinX ?? diff.x), diff.twinY ?? diff.y, now);
    state.floaters.push({ panel, x, y: y - 34, text: '+100', colour: '#5ec97e', born: now });
    sound.playFind(state.found.size);
    const remain = level().differences.length - state.found.size;
    if (remain === 0) {
      completeLevel(now);
    } else {
      showMessage(`Found it — ${diff.note}. ${remain} remain.`, now);
    }
    return;
  }
  if (alreadyFoundAt(level(), state.found, x, y)) {
    showMessage('Already found that one — keep hunting!', now, 1500);
    return;
  }
  // Wrong tap: shake, red X, strike, and 10 seconds off the clock.
  state.strikes += 1;
  state.score = Math.max(0, state.score - 25);
  state.timeLeft = Math.max(0, state.timeLeft - WRONG_TIME_PENALTY);
  state.wrongFlash = { panel, x, y, until: now + 650 };
  state.shakeUntil = now + 320;
  state.floaters.push({ panel, x, y: y - 34, text: `-${WRONG_TIME_PENALTY}s`, colour: '#ff8a7a', born: now });
  sound.playWrong();
  if (state.strikes >= MAX_STRIKES || state.timeLeft <= 0) {
    endTimeUp(now);
  } else {
    showMessage(`Not there — strike ${state.strikes} of ${MAX_STRIKES}, minus ${WRONG_TIME_PENALTY} seconds.`, now);
  }
}

function completeLevel(now) {
  state.phase = 'complete';
  state.completedLevels.add(state.levelIndex);
  const timeBonus = Math.floor(state.timeLeft) * 2;
  state.score += timeBonus;
  state.stars = 3;
  if (state.strikes >= 2 || state.hintsLeft <= 1) state.stars -= 1;
  if (state.timeLeft < level().timeLimit * 0.18) state.stars -= 1;
  state.stars = Math.max(1, state.stars);
  sound.playComplete();
  showMessage(`${level().title} complete — ${state.stars} stars, +${timeBonus} time bonus!`, now, 4000);
}

function endTimeUp(now) {
  state.phase = 'timeup';
  sound.playTimeUp();
  showMessage(`Time up — ${state.found.size} of ${level().differences.length} found.`, now, 4000);
}

function useHint(now) {
  if (state.phase !== 'playing') return;
  if (state.hintsLeft <= 0) {
    showMessage('No hints left in this picture.', now, 1600);
    return;
  }
  const unfound = level().differences.filter((d) => !state.found.has(d.id));
  if (unfound.length === 0) return;
  state.hintsLeft -= 1;
  state.timeLeft = Math.max(1, state.timeLeft - HINT_TIME_COST);
  const diff = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintPulse = { diff, until: now + 2800 };
  sound.playHint();
  showMessage(`Hint: watch the golden pulse (−${HINT_TIME_COST}s, ${state.hintsLeft} left).`, now);
}

function togglePause() {
  if (state.phase === 'playing') state.phase = 'paused';
  else if (state.phase === 'paused') state.phase = 'playing';
  sound.playClick();
}

const actions = {
  onHover(viewX, viewY) {
    state.hover = panelAt(viewX, viewY);
  },
  onClick(viewX, viewY) {
    const now = performance.now();
    sound.ensureContext();
    if (pointInRect(viewX, viewY, HINT_BUTTON)) { useHint(now); return; }
    if (pointInRect(viewX, viewY, PAUSE_BUTTON)) { togglePause(); return; }
    for (const button of LEVEL_BUTTONS) {
      if (pointInRect(viewX, viewY, button)) {
        sound.playClick();
        startLevel(button.level, now);
        return;
      }
    }
    const spot = panelAt(viewX, viewY);
    if (spot) {
      state.crosshair = { panel: spot.panel, x: spot.x, y: spot.y, visible: false };
      markSpot(spot.panel, spot.x, spot.y, now);
    }
  },
  onKey(key, shiftKey) {
    const now = performance.now();
    const step = shiftKey ? 52 : 18;
    switch (key) {
      case 'ArrowLeft': moveCrosshair(state.crosshair, -step, 0); break;
      case 'ArrowRight': moveCrosshair(state.crosshair, step, 0); break;
      case 'ArrowUp': moveCrosshair(state.crosshair, 0, -step); break;
      case 'ArrowDown': moveCrosshair(state.crosshair, 0, step); break;
      case 'Tab':
        state.crosshair.visible = true;
        state.crosshair.panel = 1 - state.crosshair.panel;
        break;
      case 'Enter':
      case ' ':
        sound.ensureContext();
        if (state.phase === 'complete') {
          startLevel(state.levelIndex < 2 ? state.levelIndex + 1 : 0, now);
        } else if (state.phase === 'timeup') {
          startLevel(state.levelIndex, now);
        } else if (state.phase === 'paused') {
          togglePause();
        } else {
          state.crosshair.visible = true;
          markSpot(state.crosshair.panel, state.crosshair.x, state.crosshair.y, now);
        }
        break;
      case 'h': case 'H': useHint(now); break;
      case 'p': case 'P': case 'Escape': togglePause(); break;
      case 'r': case 'R': startLevel(state.levelIndex, now); break;
      case 'm': case 'M':
        sound.muted = !sound.muted;
        showMessage(sound.muted ? 'Sound off.' : 'Sound on.', now, 1400);
        break;
      case '1': case '2': case '3': startLevel(Number(key) - 1, now); break;
      default: break;
    }
  },
};

attachInput(canvas, actions);

// Screenshot states (?shot=cover|garden|harbor|complete) freeze a real
// mid-game frame; normal play starts at Level 1.
const shotName = new URLSearchParams(window.location.search).get('shot');
if (shotName) applyShotState(state, LEVELS, shotName, performance.now());

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!state.frozen && state.phase === 'playing') {
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    const wholeSecond = Math.ceil(state.timeLeft);
    if (wholeSecond <= 10 && wholeSecond > 0 && wholeSecond !== state.lastTickSecond) {
      state.lastTickSecond = wholeSecond;
      sound.playTick();
    }
    if (state.timeLeft <= 0) endTimeUp(now);
  }
  state.particles = state.particles.filter((p) => now - p.born < 800);
  state.floaters = state.floaters.filter((f) => now - f.born < 1200);
  renderFrame(ctx, state, LEVELS, now);
  if (state.frozen) window.__shotReady = true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
announce('Twin Pictures: find the differences between the two pictures.');
