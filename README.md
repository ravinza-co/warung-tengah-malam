# Warung Tengah Malam

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/ravinza-co/warung-tengah-malam/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/ravinza-co/warung-tengah-malam/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete point and click story in one rainy scene. You are Sari, keeper
of Warung Nara, a midnight food stall. Courier Bimo lost his motorbike key
after paying at the cash drawer. Warm him with hot tea, follow his memory
to the menu board, open the drawer, and send him into the dawn.

The story solves by logic, not by combining everything with everything:
tea returns Bimo's memory, memory points at the menu board year, the year
opens the drawer, and the drawer holds the key. Bimo remembers what you
did, Mochi the cat guards the stools, and the radio keeps the night company.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Hand in the entry files the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How it plays

- Hover a place to see its name glow; click and Sari walks there.
- Click an inventory item to hold it, then click a person or place to use it.
- Keyboard: arrow keys walk, digits type the drawer code, Esc closes the pad.
- Screenshots: `screenshots/1-cover.jpg` to `4-dawn.jpg`, staged with
  `?shot=cover|hotspot|drawer|dawn` (see `shots.json`).

## Source layout

- `game/src/scene-paint.js` — the painted warung, rain and wet street
- `game/src/characters.js` — Sari, Bimo and Mochi, drawn by silhouette
- `game/src/hotspots.js` — usable places, glow and cursor labels
- `game/src/dialogue.js` — every line, and the dialogue bar
- `game/src/inventory.js` — the carried items and their strip
- `game/src/puzzle-chain.js` — the story logic and the drawer code
- `game/src/cursor.js` — walking, the code pad and the ending card
- `game/src/shots.js` — the four screenshot moments
- `game/src/main.js` — boot, input, sound and the render loop
- `main.ts` — copies `game/` and `screenshots/` out and writes the dossier

---

Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards
