# Hoarfrost

A 3D skiing game that runs in the browser: three and a half kilometres from the summit to the lodge.

**Play it:** https://iammonzurul.github.io/hoarfrost/

**Watch the game play itself:** https://iammonzurul.github.io/hoarfrost/?demo=1

## Controls

| Key | On the snow | In the air |
|---|---|---|
| ← → | carve | spin |
| ↑ | tuck for speed | front flip |
| ↓ | brake | backflip |
| Space | hold to crouch, let go to jump | |
| Shift | | grab your skis |

Enter starts a run, C changes the camera, R restarts, P pauses, M mutes and H hides the display.

It looks and plays best on a computer with a recent browser. On a slower one, add `?q=medium` or `?q=low` to the address. Phones get touch buttons and a lighter picture.

## How it was made

Claude Opus 5.6 built the game on its own from one prompt: "Build me a 3D skiing game that looks awesome and pretty realistic." The prompt also gave practical rules, such as keyboard controls and a demo mode. The wording is tidied here by one word.

The game's own code wasn't changed for this page. The page around it was made separately: it checks the browser and adds the touch buttons.

## The code

This repository holds only the built, compressed game, so that anyone can play it. The source code isn't published for now. All rights reserved.

The game uses [three.js](https://threejs.org), which is under the MIT licence: see `THIRD-PARTY.txt`.
