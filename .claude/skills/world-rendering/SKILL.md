---
name: world-rendering
description: Skia world rendering - createWorldDrawer, WorldObject, createSpritePainter, createSheet / drawWidth, cached tile layers and dugCells, cell sprites, atlas batches, ground and water tiles, culling, frame animation. Use when writing or changing anything in src/game/draw or a new world entity's visuals.
---

Engine APIs (`GameRenderer`, `createBlockPictureLayer`, sprite decoding): see `node_modules/@viktor-panasiuk-97/react-game-engine/ENGINE.md` and the JSDoc of each export.

## Frame

- `GAME_RENDERER` (`src/game/renderer.ts`) plugs the game into `EngineGameScene`. There is no parallax: its hook only paints the sky (`draw/sky.ts`).
- `createWorldDrawer` (`draw/world.ts`) draws, in this order: the tile layers, `WORLD_OBJECTS`, then the barge indicator in screen coordinates.
- Inside the camera transform the canvas is in world px with y down, while entities have y up: world `y` is canvas `-y`, and the top of a cell is `-(level + 1) * CELL_SIZE`.
- Never add another `<Canvas>`, and don't draw the world with React.

## Sheets

- Make every sheet with `createSheet(SPRITE_SOURCES.<name>, { frameWidth, frameHeight?, columns?, rows?, drawWidth })` (`draw/sheet.ts`). `drawWidth` is the largest width a frame is drawn at in world px; a smaller one makes the sprite blurry, because sheets are decoded for it.
- A sheet is decoded only when it's returned by an object's `getSheets(entities)` or listed in `TILE_WORLD_SHEETS`; otherwise nothing is drawn. Return only what the dive needs, such as the selected boat's and submarine's sheets.
- New images: see the `sprites` skill.

## Objects drawn every frame

- A moving or animated thing is a `WorldObject` (`draw/worldObject.ts`: `getSheets?`, `createDrawer(drawSprite)`) in its own `draw/<name>.ts`, added to `WORLD_OBJECTS` at its place in the drawing order.
- `drawSprite(canvas, sheet, column, row, x, y, width, height, opacity?)` (`createSpritePainter`) draws one frame, with `x` / `y` as the top left corner on the canvas.
- `createWorldDrawer` skips a whole object that has nothing to draw: give it `chars` (`toCharCodes`) when it draws map cells, and / or `isActive` (a list isn't empty, `isCanvasRectVisible`). It's drawn when either holds, and always when it has neither. The chars in view and one cell around are counted in `entities.charsInView` (`src/game/charsInView.ts`), again only when the view reaches other cells or a cell changes.
- Inside a drawer, skip what's out of view: `isRectVisible(view, left, bottom, right, top)` for free items (`view` has y up), or only the visible cell range for map cells (see `draw/mine.ts`).
- Mirror and rotate with `canvas.save` / `translate` / `scale(side, 1)` / `restore` around the sprite (see `draw/fish.ts`).
- To fade several overlapping parts as one image, use `saveLayer` with a paint, only while fading (see `draw/submarine.ts`).
- The code runs every frame: create paints, paths and sheets at module level or in `createDrawer`, and avoid new objects per item.
- State kept only for drawing lives in the `createDrawer` closure, not in the entities.

## Cached tile layers

- Water, ground and cell sprites are static layers made with `createTileLayer` (`draw/tileGrid.ts`), recorded into pictures of 8 × 8 cells. Visit the cells with `forEachBlockCell`.
- A layer is recorded again only where a cell changed: `mutateSetCell` queues it in `entities.dugCells` and `createTileLayers` invalidates that cell in every layer. Nothing in a layer may depend on time or on entities other than the map and ground types.
- Art reaching outside its cell needs the layer's `overhang` (world px).
- Queue tiles with `createSheetBatches`: one `drawAtlas` per sheet, drawn in the order of the sheets.
- A new sprite that stands still on a map char is an entry in `CELL_SPRITES` (`draw/cellSprites.ts`), with `createCellIcon` when it's one centered frame.
- Ground tiles are centered on the cell corners (4 × 4 sheets, index from `getGroundTileIndex`) and stacked by type in the order of `GROUND_LAYERS`, so a changed cell invalidates four corners.
- `createDepthShade` darkens water and ground with depth. The ground needs a `saveLayer` for it, which costs FPS on weak devices: don't add more of them.
- Dispose layers and the paints they own in `dispose`.

## Animation

- Frames come from time, never from React state: `loopFrame(now, frames, duration)` for loops, or the `elapsed` a system counts on the entity for one-shot animations (see `draw/explosion.ts`).
