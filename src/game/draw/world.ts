import type { WorldDrawer, WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';

import type { GameEntities } from '@/game/entities';
import { BARGE_SHEET, createBargeDrawer } from './barge';
import { drawBargeIndicator } from './bargeIndicator';
import { BOOM_SHEETS, createBoomDrawer } from './boom';
import { createHeapDrawer, HEAP_SHEETS } from './heap';
import { createSubmarineDrawer, SUBMARINE_SHEETS } from './submarine';
import { createTileDrawer, TILE_WORLD_SHEETS } from './tiles';
import { drawUnloadArea } from './unloadArea';

export const WORLD_SHEETS = [
  ...TILE_WORLD_SHEETS,
  BARGE_SHEET,
  ...SUBMARINE_SHEETS,
  ...BOOM_SHEETS,
  ...HEAP_SHEETS,
];

/** Draws the tiles, then the resource heaps, the barge, the unload area, the submarine and the booms over them, and the barge indicator on top. */
export function createWorldDrawer(resources: WorldDrawerResources): WorldDrawer<GameEntities> {
  const tiles = createTileDrawer(resources);
  const drawBarge = createBargeDrawer(resources);
  const drawSubmarine = createSubmarineDrawer(resources);
  const drawBooms = createBoomDrawer(resources);
  const drawHeaps = createHeapDrawer(resources);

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

      tiles.draw(canvas, now, entities, layout);
      drawInWorld(() => drawHeaps(canvas, entities));
      drawInWorld(() => drawBarge(canvas, entities));
      drawInWorld(() => drawUnloadArea(canvas, now, entities));
      drawInWorld(() => drawSubmarine(canvas, now, entities));
      drawInWorld(() => drawBooms(canvas, entities));
      drawBargeIndicator(canvas, entities, layout);
    },
    dispose: tiles.dispose,
  };
}
