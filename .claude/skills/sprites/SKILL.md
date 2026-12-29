---
name: sprites
description: Sprite sheets and game images - SpriteSheet definitions, SPRITE_SOURCES, sprites.json, low-quality copies, build:sprites, WebP encoding, mirror sheets, 4096 px limit, HUD Sprite component. Use when adding, replacing, resizing or encoding an image or sprite sheet.
---

- Sprite sheets are loaded with `require('@assets/images/...')`: define one `SpriteSheet` (`source`, `width`, `height`, `cellWidth?`, `cellHeight?`) per sheet.
- **World (Skia)**: `drawSprite(ctx, sheet, …)` in a `src/game/draw/<name>.ts` (see the `world-rendering` skill). Skia sheets take their image from `SPRITE_SOURCES` (`src/game/spriteSources.ts`, generated: `{ source, low }`, spread into the sheet or passed to `createGridSheet`), never a direct `require`.
- Power saver / Performance (`LOW_SPRITE_QUALITIES`) decode the `low` copy (`assets/images-low/`, ~0.65 scale, lossy WebP) to cut the loading memory peak.
- A new or changed Skia image goes into `assets/images/sprites.json` (with its `cell` size, so low cells stay whole px), then run `npm run build:sprites` (`npm run check` fails while the low copies are stale).
- Left-facing frames: no mirrored files. `mirrorSprite(SPRITE_SOURCES.x)` (`react-game-engine/src/ui/Sprite/mirrorSprite.ts`) gives a sprite whose image is built at decode time on the sprite worklet runtime (every cell flipped in place, `mirrorOf`); UI images flip with `transform: [{ scaleX: -1 }]`.
- **HUD / UI**: `<Sprite sheet column row crop? scale>` (`@engine/ui/Sprite`).
- `crop` (box inside a cell) is a workaround for sheets whose art doesn't fill the cells — each one is marked `TODO` (see `src/game/draw/gorilla.ts`).
- Keep every image ≤ 4096 px on both sides (max texture size of weak / older GPUs). Re-pack wide sheets into more rows or downscale them; prefer sizes divisible by the grid so cells are whole pixels.
- Game images (`assets/images/**` except `app/`) are WebP: lossy q90 with alpha q100 when it's smaller, otherwise lossless (`cwebp -lossless -z 9`). App icon / splash / favicon stay PNG (`app.json`).
- **Packs** (`assets/packs/<pack>/`, e.g. `xmas`): every image of a seasonal pack lives in its folder: `images/` (same layout as `assets/images`), `images-low/` (generated) and its own `sprites.json` (`{ "sprites": { ... } }`, paths relative to the pack's `images/`). `build:sprites` picks up each pack and writes all sheets into the one `SPRITE_SOURCES`.
- **Ground placement snapshots**: after changing a decoration, enemy or object sheet/image, check/review `src/game/draw/__tests__/groundPlacementSnapshots.test.ts` (`npx jest src/game/draw/__tests__/groundPlacementSnapshots -u`), see `docs/testing.md`.
