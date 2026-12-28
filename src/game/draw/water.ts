import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';
import type { SpriteSource } from '@engine/ui/Sprite';
import { createBlockPictureLayer } from '@engine/graphics/blockPictureLayer';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { isGround } from '@/utils/isGround';
import { createAtlasBatch, getFrameRect } from './atlasBatch';
import { createDepthShade } from './depthShade';
import { BLOCK_SIZE, TILE_SIZE } from './tileGrid';

const WATER_OPACITY = 0.7;
const MAX_DEPTH_OPACITY = 0.8;

const createWaterSheet = (source: SpriteSource): WorldSheet => ({
  ...source,
  width: TILE_SIZE,
  height: TILE_SIZE,
  maxScale: CELL_SIZE / TILE_SIZE,
});

const SHEETS = {
  water: createWaterSheet(SPRITE_SOURCES.tilesWater),
  waterSurface: createWaterSheet(SPRITE_SOURCES.tilesWaterSurface),
};

export const WATER_SHEETS: WorldSheet[] = Object.values(SHEETS);

/**
 * Sheet of the water in the cell, or null for none. Ground cells from the surface row down have
 * water behind them, seen through the transparent parts of the ground tiles.
 */
function getWaterSheet(map: readonly string[], surfaceRow: number, row: number, column: number) {
  const char = map[row][column];

  if (char === LEVEL_CHARS.empty) return null;
  if (isGround(char)) {
    if (row < surfaceRow) return null;

    return row === surfaceRow ? SHEETS.waterSurface : SHEETS.water;
  }

  const isSurface = row === 0 || map[row - 1][column] === LEVEL_CHARS.empty;

  return isSurface ? SHEETS.waterSurface : SHEETS.water;
}

/** Water layer, darkening with depth. */
export function createWaterLayer({ images, paint }: WorldDrawerResources) {
  const waterPaint = paint.copy();
  waterPaint.setAlphaf(WATER_OPACITY);
  const depthShade = createDepthShade(MAX_DEPTH_OPACITY);
  const batches = WATER_SHEETS.map((sheet) => ({ sheet, batch: createAtlasBatch() }));

  const layer = createBlockPictureLayer<GameEntities>({
    blockWidth: BLOCK_SIZE,
    blockHeight: BLOCK_SIZE,
    record: (canvas, block, { map }) => {
      const firstColumn = Math.max(0, block.left / CELL_SIZE);
      const lastColumn = Math.min(map[0].length, block.right / CELL_SIZE);
      const firstRow = Math.max(0, map.length - block.top / CELL_SIZE);
      const lastRow = Math.min(map.length, map.length - block.bottom / CELL_SIZE);

      const surfaceRow = depthShade.measure(map);

      for (let row = firstRow; row < lastRow; row++) {
        for (let column = firstColumn; column < lastColumn; column++) {
          const sheet = getWaterSheet(map, surfaceRow, row, column);
          const sprite = sheet && images.get(sheet.source);

          if (sprite) {
            batches[WATER_SHEETS.indexOf(sheet)].batch.add(
              getFrameRect(sprite.image),
              column * CELL_SIZE,
              (row - map.length) * CELL_SIZE,
              CELL_SIZE,
            );
          }
        }
      }

      for (const { sheet, batch } of batches) {
        const sprite = images.get(sheet.source);

        if (sprite) batch.draw(canvas, sprite.image, waterPaint);
      }

      for (let row = firstRow; row < lastRow; row++) {
        for (let column = firstColumn; column < lastColumn; column++) {
          if (getWaterSheet(map, surfaceRow, row, column) === SHEETS.water) {
            canvas.drawRect(
              {
                x: column * CELL_SIZE,
                y: (row - map.length) * CELL_SIZE,
                width: CELL_SIZE,
                height: CELL_SIZE,
              },
              depthShade.paint,
            );
          }
        }
      }
    },
  });

  return {
    ...layer,
    dispose: () => {
      layer.dispose();
      waterPaint.dispose();
      depthShade.dispose();
    },
  };
}
