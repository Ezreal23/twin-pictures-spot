# Twin Pictures

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Ezreal23/twin-pictures-spot/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Ezreal23/twin-pictures-spot/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference game in three hand-painted picture pairs. Every
scene is drawn from scratch with canvas paths — no image assets, no
network — and both panels come from the same painter, so the only pixels
that differ are the planted ones.

## The pictures

| Level | Scene | Differences | Clock |
|---|---|---|---|
| 1 | Cozy Café — a cat on the sill, croissants in the case, a clock that lies | 7 | 2:30 |
| 2 | Garden Market — bunting, apple crates, sunflowers, a wandering watering can | 9 | 3:00 |
| 3 | Night Harbor — a lighthouse, lantern boats, a moon that fills in | 11 | 3:30 |

Differences are fair but not obvious: colour swaps, missing objects,
count changes, a moved item, a flipped sign, a pattern that quietly
disappears.

## How to play

Open `game/index.html` in a desktop browser, or run `node serve.ts` and
visit http://localhost:8080. No build step, no network.

| Input | Action |
|---|---|
| Click either picture | Mark a difference (rings appear on both panels) |
| Arrow keys + `Enter`/`Space` | Move the crosshair and mark, no mouse needed |
| `Tab` | Swap the crosshair to the other panel |
| `H` or the Hint button | Golden pulse around a hiding spot (3 per picture, −15s) |
| `P` / `Esc` | Pause |
| `R` | Restart the picture |
| `1` / `2` / `3` | Jump to a level |
| `M` | Mute |

A wrong tap shakes the frame, costs 10 seconds and a strike — five
strikes or an empty clock ends the hunt. The counter always shows how
many are found and how many remain; finishing earns up to three stars
plus a time bonus.

## Layout

- `game/src/cafe-scene.js`, `garden-scene.js`, `harbor-scene.js` — one painter per picture
- `game/src/differences.js` — the planted differences as data, with hit-testing
- `game/src/render.js`, `hud.js` — frame, markers, counter, timer bar, overlays
- `game/src/input.js`, `audio.js` — mouse/keyboard; WebAudio sounds, no files
- `game/src/main.js` — state and rules; `shots.js` — frozen screenshot states
- `main.ts` — hands the game in (copies `game/` + `screenshots/`, writes the dossier)

## License

MIT — see [LICENSE](LICENSE).
