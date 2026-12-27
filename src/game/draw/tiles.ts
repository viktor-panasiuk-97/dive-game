import type { WorldDrawer, WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';

import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { CELL_ICONS, createCellIconLayer } from './cellIcons';
import { createGroundLayer, GROUND_SHEETS } from './ground';
import { createPlantLayer, PLANTS_SHEET } from './plants';
import { createWaterLayer, WATER_SHEETS } from './water';

export const TILE_WORLD_SHEETS: WorldSheet[] = [
  ...WATER_SHEETS,
  ...GROUND_SHEETS,
  PLANTS_SHEET,
  ...CELL_ICONS.map(({ sheet }) => sheet),
];

/** Draws the level tiles in view: the water, then the ground, the plants, the gasoline cans, the rocks and the chests over it. */
export function createTileDrawer(resources: WorldDrawerResources): WorldDrawer<GameEntities> {
  const water = createWaterLayer(resources);
  const ground = createGroundLayer(resources);
  const plants = createPlantLayer(resources);
  const icons = CELL_ICONS.map((icon) => createCellIconLayer(resources, icon));
  const view = { left: 0, right: 0, bottom: 0, top: 0 };

  return {
    draw: (canvas, now, entities, layout) => {
      const { x, y, scale } = entities.camera;

      for (const cell of entities.dugCells) {
        water.invalidateAt(cell.x, cell.y);
        plants.invalidateAt(cell.x, cell.y);
        for (const layer of icons) layer.invalidateAt(cell.x, cell.y);
        for (const dx of [0, CELL_SIZE]) {
          for (const dy of [0, CELL_SIZE]) ground.invalidateAt(cell.x + dx, cell.y + dy);
        }
      }
      entities.dugCells.length = 0;

      view.left = x;
      view.right = x + layout.width / scale;
      view.bottom = y;
      view.top = y + layout.height / scale;

      canvas.save();
      canvas.translate(0, layout.height);
      canvas.scale(scale, scale);
      canvas.translate(-x, y);
      water.draw(canvas, view, entities);
      ground.draw(canvas, view, entities);
      plants.draw(canvas, view, entities);
      for (const layer of icons) layer.draw(canvas, view, entities);
      canvas.restore();
    },
    dispose: () => {
      water.dispose();
      ground.dispose();
      plants.dispose();
      for (const layer of icons) layer.dispose();
    },
  };
}
