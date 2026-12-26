import { BlendMode } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';
import { createBlockPictureLayer } from '@engine/graphics/blockPictureLayer';

import groundSheet from '@assets/images/tiles/ground_sheet.webp';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { getGroundTileIndex } from '@/utils/getGroundTileIndex';
import { createDepthShade } from './depthShade';
import { BLOCK_SIZE, drawTile, TILE_SIZE } from './tileGrid';

const SHEET_COLUMNS = 4;
const MAX_DEPTH_OPACITY = 0.5;
const HALF_CELL = CELL_SIZE / 2; // world px
const TILE_OVERLAP = 1; // world px

export const GROUND_SHEET: WorldSheet = {
  source: groundSheet,
  width: TILE_SIZE * SHEET_COLUMNS,
  height: TILE_SIZE * SHEET_COLUMNS,
  maxScale: CELL_SIZE / TILE_SIZE,
};

/** Ground layer: tiles are centered on the cell corners, so their edges follow the cell borders, darkening with depth. */
export function createGroundLayer({ images, paint }: WorldDrawerResources) {
  const depthShade = createDepthShade(MAX_DEPTH_OPACITY);
  depthShade.paint.setBlendMode(BlendMode.SrcATop);

  const layer = createBlockPictureLayer<GameEntities>({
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

      depthShade.measure(map);
      canvas.saveLayer();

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
            CELL_SIZE + TILE_OVERLAP,
          );
        }
      }

      canvas.drawRect(
        {
          x: block.left - HALF_CELL,
          y: -block.top - HALF_CELL,
          width: BLOCK_SIZE + CELL_SIZE + TILE_OVERLAP,
          height: BLOCK_SIZE + CELL_SIZE + TILE_OVERLAP,
        },
        depthShade.paint,
      );
      canvas.restore();
    },
  });

  return {
    ...layer,
    dispose: () => {
      layer.dispose();
      depthShade.dispose();
    },
  };
}
