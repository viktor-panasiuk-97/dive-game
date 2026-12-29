---
name: game-systems
description: Game loop, entities, systems order, static items (mines, heaps), movers, map cell changes, level sounds, input, HUD, camera. Use when adding or changing a handler in src/game/systems, the loop, LevelScene, controls or HUD components.
---

Engine APIs (loop, `EngineGameScene`, `GameRenderer`, blocks, collections): see `node_modules/@viktor-panasiuk-97/react-game-engine/ENGINE.md` and the JSDoc of each export.

- **Entities** are one mutable object (`GameEntities`, `createGameEntities` in `src/game/entities.ts`), made once per screen mount by `useLevelLoop` for a new dive or from the saved snapshot. Systems mutate it and return it. It holds data only.
- **Map**: `entities.map` has one `LEVEL_CHARS` char (`src/game/chars.ts`) per cell, rows from top to bottom. World px have y up and `level` counts from the bottom: `row = map.length - 1 - level`. `ground` has the same rows with the ground type of every cell, also under hidden items; read it with `getGroundType`. Never use char literals.
- **Changing a cell**: only through `mutateSetCell` / `mutateClearCell` (`src/game/systems/clearCell.ts`). They queue the cell in `dugCells`, which redraws its cached tiles, and mark `charsInView` stale. A direct write to `entities.map` skips both, so objects drawn by char may not show up.
- **Systems** run in the order of `SYSTEMS` in `src/game/systems/index.ts`, and the order is behavior. `GAME_OVER_SYSTEMS` lists what still runs after the game is over; `useGameOver` switches between them. A new system goes in `src/game/systems/handlers/` and into `SYSTEMS` at the right place; helpers shared by systems stay in `src/game/systems/`.
- **Time**: always `clampFrameDelta(time.delta)`. Speeds are world px / ms, durations ms. Smooth following uses `getEaseFactor(delta, inertia)`. Functions that mutate an argument start with `mutate`.
- **Static items** (things lying still that react to the submarine: mines, resource heaps) are configs run by the one `StaticItemsHandler`, made with `defineStaticItem` (`src/game/systems/staticItems/types.ts`): `getItems`, `isColliding`, `onCollide`, optional `tick`. Add a new one in `staticItems/` and to `STATIC_ITEMS`, not as a new system. Items that are map cells take their candidates from a lookup made with `createCellsAround`.
- **Lists updated item by item** (fish, explosions) use the engine's `createMoverHandler`: `getItems` and `tick`; `tick` returning false removes the item.
- **Damage**: a hit goes through `mutateTakeDamage`, which respects and starts the immunity time. Suffocation takes health directly on purpose, so other hits still land.
- **Resources**: `mutateLoadTrunk` (`src/game/systems/loadTrunk.ts`) puts them into the trunk and returns the amount taken.
- **Sounds**: systems never play sounds, they push a `LevelSound` into `entities.sounds`; `useLevelSounds` plays them.
- **Saving**: state that must survive leaving a dive goes into `GameSnapshot`, `createSnapshot` and `mutateResumeSnapshot` (`src/game/snapshot.ts`).
- **Scene**: `LevelScene` mounts `EngineGameScene` with the HUD as children. The loop stops while the leave modal, the portrait overlay or the loader shows.
- **Input**: controls are React components, not loop touches. `DirectionPad` (`useDirectionPad`, Gesture Handler pan) and the buttons call the setters from `useLevelLoop`, which write into the entities (`direction`, `submarine.boosting`, `radar`). Systems read the pad through `getSteering(entities)`.
- **HUD**: plain React Native components inside `UiScaleView`, over the canvas. They read the loop with `useLoopValue(loop, select)` and a selector from `src/game/selectors.ts`, which re-renders only when the value changes, so round values that change every frame; `useThrottledLoopValue` limits updates to one per second. Lists shown by the HUD (`pickups`, `unloads`, `boat.items`) are replaced, not mutated. `WorldAnchor` keeps a view above a world point.
- **Camera** (`handlers/camera.ts`, runs last): centers the submarine with inertia on both axes, stops at the level edges and shakes while drilling. `camera.x` / `camera.y` are the left / bottom of the view; `scale` fits `WORLD_HEIGHT` (`src/game/renderer.ts`) to the screen height.
