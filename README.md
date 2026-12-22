# THE CLOCKMAKER'S LAST HOUR — Escape Room

[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/onichan179/clockmaker-escape-room/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/onichan179/clockmaker-escape-room/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

An original offline escape-room game for the desktop browser. You are locked
in old Bram the clockmaker's workshop at midnight: **one room in a single
frame** — grandfather clock, bookshelf, desk, fern, sleeping cat, and a door
with **three locks**. Every clue is hidden in plain sight.

## The three locks

1. **Desk drawer** — a brass key hides under the fern pot. Inside: a
   screwdriver and a torn note.
2. **Wall safe (dial)** — the grandfather clock stopped at **7:14**, and the
   painting counts **three stars**: dial `07 · 14 · 03` for the silver key.
3. **The door** — silver key (top), iron key from the screwed-shut vent
   (bottom), and a **keypad** whose code only glows on the wallpaper when
   you switch the desk lamp **off**.

Your **inventory** (bottom bar) holds everything you find; objectives and a
timer track the escape, hints are one keypress away, and the room is alive
with moonlight, lamp glow, dust motes and a pendulum that remembers swinging.

## Play

Open `game/index.html` in a desktop browser — no network, no build step.

- **Mouse** — hover to find what glows, click to examine / use
- **1–5** — select inventory item · **H** — hint · **Esc** — close · **R** — restart
- Dial arrows and keypad buttons are clickable; digits type on the keypad too

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` via `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots in `screenshots/` are real renders of the game's own code
(the room, the safe dial, the dark-room clue, and the escape).
