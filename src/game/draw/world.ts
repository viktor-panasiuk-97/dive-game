import type { WorldDrawer, WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';

import type { GameEntities } from '@/game/entities';
import { BARGE_SHEETS, createBargeDrawer } from './barge';
import { drawBargeIndicator } from './bargeIndicator';
import { EXPLOSION_SHEETS, createExplosionDrawer } from './explosion';
import { createFishDrawer, FISH_SHEET } from './fish';
import { createGroundBurstDrawer } from './groundBurst';
import { createHeapDrawer, HEAP_SHEETS } from './heap';
import { createMineDrawer } from './mine';
import { drawRadar } from './radar';
import { createSubmarineDrawer, getSubmarineSheets } from './submarine';
import { createTileDrawer, TILE_WORLD_SHEETS } from './tiles';
import { drawUnloadArea } from './unloadArea';

/** The sheets the level draws, with only the selected boat's and submarine's. */
export const getWorldSheets = ({ boat, submarine }: GameEntities) => [
  ...TILE_WORLD_SHEETS,
  BARGE_SHEETS[boat.config.sprite],
  ...getSubmarineSheets(submarine.id),
  ...EXPLOSION_SHEETS,
  ...HEAP_SHEETS,
  FISH_SHEET,
];

/** Draws the tiles, then the fish, the mines over them, the resource heaps, the barge, the unload area, the submarine, the ground bursts, the explosions and the radar over them, and the barge indicator on top. */
export function createWorldDrawer(resources: WorldDrawerResources): WorldDrawer<GameEntities> {
  const tiles = createTileDrawer(resources);
  const drawBarge = createBargeDrawer(resources);
  const drawSubmarine = createSubmarineDrawer(resources);
  const groundBursts = createGroundBurstDrawer();
  const drawExplosions = createExplosionDrawer(resources);
  const drawHeaps = createHeapDrawer(resources);
  const drawFish = createFishDrawer(resources);
  const drawMines = createMineDrawer(resources);
  const view = { left: 0, right: 0, bottom: 0, top: 0 };

  return {
    draw: (canvas, now, entities, layout) => {
      const { x, y, scale } = entities.camera;
      const drawInWorld = (drawEntity: () => void) => {
        canvas.save();
        canvas.translate(0, layout.height);
        canvas.scale(scale, scale);
        canvas.translate(-x, y);
        drawEntity();
        canvas.restore();
      };

      view.left = x;
      view.right = x + layout.width / scale;
      view.bottom = y;
      view.top = y + layout.height / scale;

      tiles.draw(canvas, now, entities, layout);
      drawInWorld(() => drawFish(canvas, now, view, entities));
      drawInWorld(() => drawMines(canvas, now, view, entities));
      drawInWorld(() => drawHeaps(canvas, entities));
      drawInWorld(() => drawBarge(canvas, now, entities));
      drawInWorld(() => drawUnloadArea(canvas, now, entities));
      drawInWorld(() => drawSubmarine(canvas, now, entities));
      drawInWorld(() => groundBursts.draw(canvas, entities));
      drawInWorld(() => drawExplosions(canvas, entities));
      drawInWorld(() => drawRadar(canvas, view, entities));
      drawBargeIndicator(canvas, entities, layout);
    },
    dispose: () => {
      tiles.dispose();
      groundBursts.dispose();
    },
  };
}
