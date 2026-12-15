// shots.js — frozen mid-game states behind ?shot=cover|garden|harbor|complete,
// so screenshots are real renders of the game itself: markers on the
// differences already found, several still unfound, counter and timer live.

export const SHOT_STATES = {
  // Cover: Level 1 mid-hunt, 3 of 7 found, 4 still hiding.
  cover: { level: 0, foundCount: 3, timeLeft: 104, score: 340, strikes: 1, hintsLeft: 3 },
  // Level 2: 4 of 9 found.
  garden: { level: 1, foundCount: 4, timeLeft: 121, score: 460, strikes: 1, hintsLeft: 2 },
  // Level 3: 5 of 11 found, timer entering the amber.
  harbor: { level: 2, foundCount: 5, timeLeft: 88, score: 560, strikes: 2, hintsLeft: 2 },
  // Level 1 finished: every marker ringed, three-star overlay.
  complete: { level: 0, foundCount: 7, timeLeft: 63, score: 826, strikes: 1, hintsLeft: 2, phase: 'complete', stars: 3 },
};

/** Apply a named shot state to a fresh game state. Returns false if unknown. */
export function applyShotState(state, levels, name, now) {
  const shot = SHOT_STATES[name];
  if (!shot) return false;
  const level = levels[shot.level];
  state.levelIndex = shot.level;
  state.found = new Set(level.differences.slice(0, shot.foundCount).map((d) => d.id));
  state.foundAt = new Map([...state.found].map((id) => [id, now - 5000]));
  state.timeLeft = shot.timeLeft;
  state.score = shot.score;
  state.strikes = shot.strikes;
  state.hintsLeft = shot.hintsLeft;
  state.phase = shot.phase ?? 'playing';
  state.stars = shot.stars ?? 0;
  if (state.phase === 'complete') state.completedLevels.add(shot.level);
  state.frozen = true;
  return true;
}
