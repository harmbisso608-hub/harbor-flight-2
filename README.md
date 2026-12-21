# harbor-flight-2

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/harmbisso608-hub/harbor-flight-2/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/harmbisso608-hub/harbor-flight-2/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

**Ember Cay Run** — a complete offline flight game in one static page. Golden hour over a low-poly archipelago: Turtle Cay, Palm Cay, a striped lighthouse on Ember Cay, cottages with their windows lit, palms, sailboats at anchor. Thread ten ember rings in order (dead-centre passes pay up to 1,500), then land on runway 36 on Home Cay for a graded finish (S/A/B/C) with centreline and time bonuses. Come in hot, steep or sideways and the cays win.

Full HUD: compass tape with heading, speed and altitude tapes, score, ring count, course timer, next-ring arrow with distance, throttle and vertical-speed readouts, and an archipelago chart minimap. Procedural engine hum and chimes via WebAudio; no assets, no network requests.

## Controls

- **Mouse** steer toward the pointer; hold button or **Space** to boost; wheel adjusts throttle
- **W/S** or **↑/↓** pitch · **A/D** or **←/→** bank and turn
- **Shift/Ctrl** throttle up/down · **P** pause · **M** mute · **R** restart

## Run it

Open `game/index.html` in desktop Chrome (any static server works too), or hand the entry in:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/ember-out node main.ts
```

That copies `game/` and `screenshots/` to the output directory and writes `dossier.json` there.
