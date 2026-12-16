# The Midnight Timetable — Who Swapped the Buffet?

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Bounty-Hunter99/night-train-buffet/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Bounty-Hunter99/night-train-buffet/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Someone swapped the buffet during the tunnel. A complete spot-the-difference
mystery in vanilla JavaScript + Canvas: twin 9:00 BEFORE / 9:12 AFTER THE
TUNNEL carriages, a ticket counter of slips left, and a meta-game that is
visible on the cover — the conductor's log of named slips, six kinds of
change (VANISHED, TINTED, TURNED, COUNTED, SWAPPED, MIRRORED), and four
suspect passengers who collect clue pips as you pin slips.

## What's inside

- **6 carriages, 72 slips**: Ember Viaduct, Velvet Harbour, Moonlit Forest,
  Aurora Sidings, Gilded Terminus, Midnight Finale — 12 differences each,
  every carriage with its own night landscape outside the arched windows
  (viaduct rooftops, harbour lighthouse, pine forest, aurora, terminus
  clock, city) and its own palette.
- **3 conductor-lantern lights**: Daylight, Amber Lantern (exposes TINTED +
  SWAPPED slips) and Moonlight (exposes MIRRORED + TURNED slips), key L.
- **Layered illustrated scene**: damask wallpaper, luggage rack with
  suitcases, curtained arched windows, hanging lamps with glow, plate shelf,
  labelled jars and bottles, marble counter, steaming teapot, cake under a
  glass dome, a moustached waiter with cloche tray, the buffet cat, patterned
  rug, clothed foreground tables — gradients, wood grain, shadows, vignette
  and grain, all drawn in code. No assets, no network.
- **Named slips**: the moon turned crescent, a lamp went dark, the clock
  jumped to ten past, the menu flipped to CLOSED, a bottle left the shelf,
  the teapot turned teal, the waiter's hat vanished, the cherry vanished,
  the cat changed ends, a third cup appeared, the flower turned blue, a
  stool cushion turned plum — each pinned with a numbered gold ring and a
  kind tag, logged by name, and counted against a suspect.
- Streak scoring, mistakes counter, hints cost 120, re-tapping a pinned slip
  is free, 1.8x twin lens, keyboard (H hint, Z lens, L lantern, P pause,
  R restart, N next carriage, M mute) and synthesized sound.

Open `game/index.html` in a desktop browser, or `node serve.ts`.
