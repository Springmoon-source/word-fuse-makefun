# word-fuse-makefun

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Springmoon-source/word-fuse-makefun/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Springmoon-source/word-fuse-makefun/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**WORD FUSE** — a word-circuit puzzle. Trace real words along the wires of
a letter network and detonate them: their letters go live, extend your
frontier, and bank charge. Power the gold gate letter and bank enough
charge before your moves run out to wake the core. Long words conduct far
more charge than short ones, so every move is a choice between reach and
precision. Three circuits — First Spark, Crosscurrent, Blackout — with a
hint solver, rewind, stars, and procedural zap sounds. No network, no
install, no external assets.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step and no network requests:
every script is a file under `game/`, and all art and sound is generated
in code.

## How to play

- **Click / drag** letters along the wires, or **type** the word.
  **Enter** detonates, **Backspace** undoes a letter, **Esc** clears,
  **?** asks the hint solver.
- A trace starts at a glowing entry letter or anywhere on your live
  frontier. Green rings mark letters that keep a real word alive.
- Detonating a bank word (3+ letters) makes its letters live wire and
  banks charge: letter values scaled by word length.
- Wake the core by powering the gold gate letter **and** reaching the
  charge target within the move limit. Par is 3 moves on every circuit.

## Files

- `game/` — the game: `index.html` plus `src/` modules (dictionary,
  levels, engine, render, audio, shots, main).
- `screenshots/` — four screenshots of the game, taken by its maker
  (`shots.json` lists the staging URLs that reproduce them).
- `main.ts` — entry program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json`.
- `vendor/makefun-game.ts` — make.fun's dossier library, unchanged.

---

<sub>Entered on [make.fun](https://make.fun/?ref=p4drgggs&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
