import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';
import { createBlockPictureLayer } from '@engine/graphics/blockPictureLayer';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { getPlantVariant } from '@/utils/getPlantVariant';
import { BLOCK_SIZE } from './tileGrid';

const FRAME_SIZE = 200; // sheet px
const SHEET_COLUMNS = 5;
const SHEET_ROWS = 2;
const SIZES = [90, 125, 160]; // world px
const ROOT_DEPTH = 8; // world px
const MAX_SIZE = Math.max(...SIZES);

export const PLANTS_SHEET: WorldSheet = {
  ...SPRITE_SOURCES.objectsPlantsSheet,
  width: FRAME_SIZE * SHEET_COLUMNS,
  height: FRAME_SIZE * SHEET_ROWS,
  cellWidth: FRAME_SIZE,
  cellHeight: FRAME_SIZE,
  maxScale: MAX_SIZE / FRAME_SIZE,
};

/** Plant layer: each plant stands in the middle of its cell, slightly rooted into the ground. */
export function createPlantLayer({ images, paint }: WorldDrawerResources) {
  return createBlockPictureLayer<GameEntities>({
    blockWidth: BLOCK_SIZE,
    blockHeight: BLOCK_SIZE,
    overhang: MAX_SIZE + ROOT_DEPTH - CELL_SIZE,
    record: (canvas, block, { map }) => {
      const sprite = images.get(PLANTS_SHEET.source);

      if (!sprite) return;

      const width = FRAME_SIZE * sprite.scaleX;
      const height = FRAME_SIZE * sprite.scaleY;
      const firstColumn = Math.max(0, block.left / CELL_SIZE);
      const lastColumn = Math.min(map[0].length, block.right / CELL_SIZE);
      const firstLevel = Math.max(0, block.bottom / CELL_SIZE);
      const lastLevel = Math.min(map.length, block.top / CELL_SIZE);

      for (let level = firstLevel; level < lastLevel; level++) {
        for (let column = firstColumn; column < lastColumn; column++) {
          if (map[map.length - 1 - level][column] !== LEVEL_CHARS.plant) continue;

          const { type, size } = getPlantVariant(
            column,
            level,
            SHEET_COLUMNS * SHEET_ROWS,
            SIZES.length,
          );
          const side = SIZES[size];

          canvas.drawImageRect(
            sprite.image,
            {
              x: (type % SHEET_COLUMNS) * width,
              y: Math.floor(type / SHEET_COLUMNS) * height,
              width,
              height,
            },
            {
              x: (column + 0.5) * CELL_SIZE - side / 2,
              y: -level * CELL_SIZE + ROOT_DEPTH - side,
              width: side,
              height: side,
            },
            paint,
          );
        }
      }
    },
  });
}
