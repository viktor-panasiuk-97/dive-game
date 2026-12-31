import type { SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';
import type { VisibleArea } from '@engine/loop/visibleRange';

import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { CELL_SPRITES, createCellSpriteLayer } from './cellSprites';
import { createGroundLayer, GROUND_SHEETS } from './ground';
import { createOilLayer, OIL_SHEET } from './oil';
import { PLANT_SPRITE } from './plant';
import { createWaterLayer, WATER_SHEETS } from './water';

export const TILE_WORLD_SHEETS: WorldSheet[] = [
  ...WATER_SHEETS,
  ...GROUND_SHEETS,
  OIL_SHEET,
  ...CELL_SPRITES.map(({ sheet }) => sheet),
];

/**
 * The level tiles in view: the water, the spilled oil, then the ground and the cell sprites over it, without the
 * plants when they sway.
 */
export function createTileLayers(
  resources: WorldDrawerResources,
  plantsSway: boolean,
  oilGlints: boolean,
) {
  const cellSprites = plantsSway
    ? CELL_SPRITES.filter((sprite) => sprite !== PLANT_SPRITE)
    : CELL_SPRITES;
  const spriteLayers = new Map(
    cellSprites.map((sprite) => [sprite.char, createCellSpriteLayer(resources, sprite)]),
  );
  const oil = createOilLayer(resources, oilGlints);
  const layers = [
    createWaterLayer(resources),
    oil,
    createGroundLayer(resources),
    ...spriteLayers.values(),
  ];

  return {
    draw: (canvas: SkCanvas, view: VisibleArea, entities: GameEntities, now: number) => {
      for (const cell of entities.dugCells) {
        for (const layer of layers) layer.invalidateAt(cell.x, cell.y);
      }
      entities.dugCells.length = 0;

      for (const cell of entities.oilChanges) oil.invalidateAt(cell.x, cell.y);
      entities.oilChanges.length = 0;

      for (const { char, column, level } of entities.shownSprites) {
        spriteLayers.get(char)?.invalidateAt(column * CELL_SIZE, level * CELL_SIZE);
      }
      entities.shownSprites.length = 0;

      for (const layer of layers) layer.draw(canvas, view, entities, now);
    },
    dispose: () => {
      for (const layer of layers) layer.dispose();
    },
  };
}
