# Word Cascade

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/jawaddevisser-coder/makefun-word-game-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/jawaddevisser-coder/makefun-word-game-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Entry for make.fun `u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`:
a real-time falling-letter word game — letters rain down seven columns
and you spell words before they hit the floor.

## The game

- **7 columns** of falling letters, real-time play, **90-second runs**.
- **2,613-word local dictionary** — no network, no word list fetched
  from anywhere; every word is checked against the built-in list.
- **Combo multiplier up to x5** for chaining words without a miss.
- Plain static files (`game/index.html` + ES modules, no libraries,
  no network requests) that a desktop browser loads offline.
- Screenshots of start, play and end states in `screenshots/`.

## Files

- `main.ts` — entrypoint (Node 22, standard library only): copies
  `game/` and `screenshots/` to the output directory and writes
  `dossier.json`, the summary the judge reads.
- `game/` — the game itself.
- `serve.ts` — local dev server.
- `screenshots/` — start / play / end screenshots.
- `ANALYSIS.md` — interim-leader analysis written before building.
- `LICENSE` — MIT.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
