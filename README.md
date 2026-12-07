# gull-rock-light

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/www59979316-create/gull-rock-light-2/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/www59979316-create/gull-rock-light-2/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**Gull Rock Light** — an original point and click adventure in three painted scenes.

The keeper Tomas is feverish in his chair and the great lamp of Gull Rock has stood
dark for three nights. His apprentice Wren has until dawn — when the mail ship
*Petrel* rounds the point — to light it again. The night is a chain of small,
story-shaped problems: a harbour letter, a brass key, a flask of lamp oil, a well
crank rusted stiff, a door winch waiting on that same crank, and one true spark.

- **Scenes:** the keeper's cottage, the cliff yard, and the lamp room.
- **The chain:** read the letter → take the brass key → unlock the cabinet for the
  oil flask → ask Tomas for his striker → oil the rusted crank → crank the
  lighthouse door open → strike the lamp.
- **Played with mouse and keyboard:** click to walk and to use; click a satchel
  item, then a thing, to use the one on the other; hover to hear what answers
  back; Space advances talk. Tomas remembers what you have done and says so, and
  the yard gull has opinions of its own.
- **Tech:** plain static files under `game/` — canvas-painted scenes, ES modules,
  tiny synthesized sounds. No build step, no network requests. All art, writing
  and sound are original to this entry.

## Run it

```sh
node serve.ts            # serves game/ at http://localhost:8080
# or hand it in the way the grader does:
MAKEFUN_OUTPUT_DIR=out node main.ts   # copies game/ + screenshots/ to out/, writes out/dossier.json
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=sxe109jd&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
