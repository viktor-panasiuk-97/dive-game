import { Skia, TileMode } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';
import { createBlockPictureLayer } from '@engine/graphics/blockPictureLayer';

import water from '@assets/images/tiles/water.webp';
import waterSurface from '@assets/images/tiles/water_surface.webp';
import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { BLOCK_SIZE, drawTile, TILE_OVERLAP, TILE_SIZE } from './tileGrid';

const WATER_OPACITY = 0.7;
const DEPTH_HEIGHT = CELL_SIZE * 40; // world px
const DEPTH_COLORS = ['rgba(3, 18, 60, 0)', 'rgba(3, 18, 60, 0.8)'].map((color) =>
  Skia.Color(color),
);

const createWaterSheet = (source: WorldSheet['source']): WorldSheet => ({
  source,
  width: TILE_SIZE,
  height: TILE_SIZE,
  maxScale: CELL_SIZE / TILE_SIZE,
});

const SHEETS = {
  water: createWaterSheet(water),
  waterSurface: createWaterSheet(waterSurface),
};

export const WATER_SHEETS: WorldSheet[] = Object.values(SHEETS);

/**
 * Sheet of the water in the cell, or null for none. Ground cells from the surface row down have
 * water behind them, seen through the transparent parts of the ground tiles.
 */
function getWaterSheet(map: readonly string[], surfaceRow: number, row: number, column: number) {
  const char = map[row][column];

  if (char === LEVEL_CHARS.empty) return null;
  if (char === LEVEL_CHARS.ground) {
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
  const depthPaint = Skia.Paint();
  depthPaint.setAntiAlias(false);
  let depthMap: readonly string[] | null = null;
  let surfaceRow = 0;

  const measureDepth = (map: readonly string[]) => {
    if (map === depthMap) return;

    surfaceRow = map.findIndex((row) => row.includes(LEVEL_CHARS.water));
    const top = (surfaceRow + 1 - map.length) * CELL_SIZE;
    const shader = Skia.Shader.MakeLinearGradient(
      { x: 0, y: top },
      { x: 0, y: top + DEPTH_HEIGHT },
      DEPTH_COLORS,
      null,
      TileMode.Clamp,
    );
    depthPaint.setShader(shader);
    shader.dispose();
    depthMap = map;
  };

  const layer = createBlockPictureLayer<GameEntities>({
    blockWidth: BLOCK_SIZE,
    blockHeight: BLOCK_SIZE,
    overhang: TILE_OVERLAP,
    record: (canvas, block, { map }) => {
      const firstColumn = Math.max(0, block.left / CELL_SIZE);
      const lastColumn = Math.min(map[0].length, block.right / CELL_SIZE);
      const firstRow = Math.max(0, map.length - block.top / CELL_SIZE);
      const lastRow = Math.min(map.length, map.length - block.bottom / CELL_SIZE);

      measureDepth(map);

      for (let row = firstRow; row < lastRow; row++) {
        for (let column = firstColumn; column < lastColumn; column++) {
          const sheet = getWaterSheet(map, surfaceRow, row, column);
          const sprite = sheet && images.get(sheet.source);

          if (sprite) {
            drawTile(
              canvas,
              sprite.image,
              { x: 0, y: 0, width: sprite.image.width(), height: sprite.image.height() },
              column * CELL_SIZE,
              (row - map.length) * CELL_SIZE,
              waterPaint,
            );
          }
        }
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
              depthPaint,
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
      depthPaint.dispose();
    },
  };
}
