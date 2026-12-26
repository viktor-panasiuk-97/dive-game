import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';
import { createBlockPictureLayer } from '@engine/graphics/blockPictureLayer';

import groundSheet from '@assets/images/tiles/ground_sheet.webp';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { getGroundTileIndex } from '@/utils/getGroundTileIndex';
import { BLOCK_SIZE, drawTile, TILE_OVERLAP, TILE_SIZE } from './tileGrid';

const SHEET_COLUMNS = 4;
const HALF_CELL = CELL_SIZE / 2; // world px

export const GROUND_SHEET: WorldSheet = {
  source: groundSheet,
  width: TILE_SIZE * SHEET_COLUMNS,
  height: TILE_SIZE * SHEET_COLUMNS,
  maxScale: CELL_SIZE / TILE_SIZE,
};

/** Ground layer: tiles are centered on the cell corners, so their edges follow the cell borders. */
export function createGroundLayer({ images, paint }: WorldDrawerResources) {
  return createBlockPictureLayer<GameEntities>({
    blockWidth: BLOCK_SIZE,
    blockHeight: BLOCK_SIZE,
    overhang: HALF_CELL + TILE_OVERLAP,
    record: (canvas, block, { map }) => {
      const sprite = images.get(GROUND_SHEET.source);

      if (!sprite) return;

      const size = sprite.image.width() / SHEET_COLUMNS;
      const firstColumn = Math.max(0, block.left / CELL_SIZE);
      const lastColumn = Math.min(map[0].length, block.right / CELL_SIZE - 1);
      const firstLevel = Math.max(0, block.bottom / CELL_SIZE);
      const lastLevel = Math.min(map.length, block.top / CELL_SIZE - 1);

      for (let level = firstLevel; level <= lastLevel; level++) {
        for (let column = firstColumn; column <= lastColumn; column++) {
          const index = getGroundTileIndex(map, column, level);

          if (index === 0) continue;

          drawTile(
            canvas,
            sprite.image,
            {
              x: (index % SHEET_COLUMNS) * size,
              y: Math.floor(index / SHEET_COLUMNS) * size,
              width: size,
              height: size,
            },
            column * CELL_SIZE - HALF_CELL,
            -level * CELL_SIZE - HALF_CELL,
            paint,
          );
        }
      }
    },
  });
}
