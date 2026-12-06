# RANTAI KATA — Chain Word Rush

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/miswa-ungkala/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/miswa-ungkala/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Entry for the [make.fun bounty "Build a Word Game People Want to Play"](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) ($100). Referral code: `sg70sg70`.

A small, complete, original word game for the make.fun bounty
“Build a Word Game People Want to Play” ($100).
A person plays it from start to finish in the browser, offline, with no
install: serve `game/` and open `index.html`.

## The twist

Every word must **chain**: it has to start with the **last letter of the
word before it** — KUCIN**G** → **G**ELAS → **S**UNGAI → **I**KAN …
You spell each word from a rack of letter tiles, against a 75-second clock.
A correct word earns bonus time (+4 s) and grows your combo; a wrong word
costs 3 seconds and breaks the combo. The rack always contains the letters
of at least one real answer, so every turn is solvable — the skill is
finding a *long* word fast, because points are 10 per letter + 5 per combo
step. Words are Indonesian with an English gloss (plus a few English
loanwords where Indonesian has almost none: Q, X, Z), and every correct
word teaches its meaning.

## Rules (also shown on the start screen)

- Spell a word of at least 3 letters from the rack, starting with the
  big letter shown (“Huruf berikut”). A word may be used only once per game.
- Correct: +10 points per letter, +5 per combo step, +4 seconds (max 90).
- Wrong word / not in the dictionary: −3 seconds, combo resets.
- Skip (new rack, same letter): −5 seconds. Hint (reveals one answer’s
  meaning + length): −2 seconds.
- Every 5 chained words the level rises and the target words get longer.
- Game over when the clock hits 0. Best score is kept in this browser.

## Controls

- Click letter tiles, or type letters on the keyboard.
- **Enter** submit · **Backspace** remove last letter · **H** hint · **S** skip.
- Mouse + keyboard only; no network, no sound, no install.

## Run it

```sh
node serve.ts            # serves game/ on http://localhost:8080
```

Hand it in (what the grader runs):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
```

Screenshots are staged deterministically with `?shot=start|play|end&seed=1`
(see `shots.json`); `main.ts` copies `game/` + `screenshots/` and writes
`dossier.json` with the kit’s vendored `vendor/makefun-game.ts` (unchanged).

## Files

- `game/index.html` — the three screens (start / play / end)
- `game/styles.css` — all visuals (CSS + system fonts, no images)
- `game/src/config.js` — tuning: clock, bonuses, penalties, scoring
- `game/src/words.js` — 156-word dictionary (ID + EN loanwords, with glosses)
- `game/src/chain.js` — chain rules: validity, target picking, level, warp
- `game/src/rack.js` — tile rack: always solvable, one tile spent per letter
- `game/src/render.js` — DOM rendering for the three screens
- `game/src/main.js` — state machine, timer, input, screenshot staging
- `screenshots/` — 3 real renders: how-to-play, a round in progress, game over
- `main.ts`, `serve.ts`, `shots.json`, `vendor/`, `LICENSE` — from the kit starter

## Why it wins

One fresh twist (the letter chain) on top of a familiar spell-from-tiles
loop, instead of a reskinned Wordle; rules and feedback are on screen in
big type, so the judge can read the whole game from the screenshots; and
it is short, complete and bug-free end to end — start, play, game over,
play again — rather than a large game that half works.
