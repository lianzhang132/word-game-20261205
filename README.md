# Compound Interest — a word-brewing game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/lianzhang132/word-game-20261205/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/lianzhang132/word-game-20261205/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Brew compound words in the cauldron. A customer orders one compound word,
described in plain words — *“a tall yellow flower that turns to follow the
sun”* — and you brew it from the shelves: one word-part from the left, one
from the right. Serve the order, earn coins, and keep the streak alive,
because every order in a row adds +15% interest to the next payout. The
interest compounds — that is the whole game, and the whole joke.

## The twist

Most word games ask you to spell. This one asks you to **build**: the word
is split in half, and the halves are mixed with decoys. Some wrong pairs
spell real words too — `SUN + SET = SUNSET` is a perfectly good word, just
not the one the customer ordered. Only the definition tells the true brew
apart from the decoys, so the game is reading comprehension disguised as
alchemy, not a spelling test.

## How to play

1. **Read the order.** The customer wants one compound word, described in
   plain words.
2. **Pick two halves.** Click one word-part on the left shelf and one on the
   right, then press **Brew** — or just type the whole word and hit Enter.
3. **Mind the cauldron.** A correct brew serves the order: 100 coins plus a
   speed bonus, multiplied by your streak interest. A wrong brew spills:
   −5 seconds and the streak is gone.

One shift lasts **90 seconds** or **12 orders**, whichever comes first. End
of shift, you get a rank — from *Cauldron Washer* up to *Grand Word
Alchemist* — plus your best brew and your accuracy.

## Controls

- **Mouse:** click a half on each shelf, then **Brew**.
- **Keyboard:** type the compound word, press **Enter**. Press **R** after a
  shift ends to brew another one.

## Run it

No build step, no network, no sign-up. Serve the `game/` folder with any
static server and open `index.html` in desktop Chrome:

```sh
cd game && python3 -m http.server 8080
# open http://localhost:8080
```

Screenshot states (deterministic, seeded) for the entry's pictures:

- `?shot=start&seed=1` — title / how-to-play screen
- `?shot=play&seed=1` — a round in progress, mid-brew
- `?shot=end&seed=1` — end-of-shift results

## Files

| File | Job |
| --- | --- |
| `game/index.html` | The page shell: three screens, no inline game code |
| `game/css/style.css` | The word-brewery look |
| `game/js/wordbank.js` | 89 compound words, definitions, decoy dealing, seeded RNG |
| `game/js/brewing.js` | The shift: state, scoring, streak interest, brew rules |
| `game/js/render.js` | The three screens (title, play, end of shift) |
| `game/js/main.js` | Boot, input wiring, shift clock, sounds, screenshot mode |
| `main.ts` | Hands the game in: copies `game/` + `screenshots/` to `/output` and writes `dossier.json` |
| `vendor/makefun-game.ts` | make.fun's dossier library, unchanged from the kit |

## Entry

Built for the make.fun bounty **“Build a Word Game People Want to Play”**
($100 USDC): https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01

MIT licensed. Original words, art and code — no borrowed game, no borrowed
assets.
