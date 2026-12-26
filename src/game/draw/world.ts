import type { WorldDrawer, WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';

import type { GameEntities } from '@/game/entities';
import { createSubmarineDrawer, SUBMARINE_SHEETS } from './submarine';
import { createTileDrawer, TILE_WORLD_SHEETS } from './tiles';

export const WORLD_SHEETS = [...TILE_WORLD_SHEETS, ...SUBMARINE_SHEETS];

/** Draws the tiles and the submarine over them. */
export function createWorldDrawer(resources: WorldDrawerResources): WorldDrawer<GameEntities> {
  const tiles = createTileDrawer(resources);
  const drawSubmarine = createSubmarineDrawer(resources);

  return {
    draw: (canvas, now, entities, layout) => {
      tiles.draw(canvas, now, entities, layout);

      const { x, y, scale } = entities.camera;

      canvas.save();
      canvas.translate(0, layout.height);
      canvas.scale(scale, scale);
      canvas.translate(-x, y);
      drawSubmarine(canvas, now, entities);
      canvas.restore();
    },
    dispose: tiles.dispose,
  };
}
