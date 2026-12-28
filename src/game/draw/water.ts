import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { SpriteSource } from '@engine/ui/Sprite';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { isGround } from '@/utils/isGround';
import { createDepthShade } from './depthShade';
import { createSheet } from './sheet';
import { createSheetBatches } from './sheetBatches';
import { createTileLayer, forEachBlockCell, TILE_SIZE } from './tileGrid';

const WATER_OPACITY = 0.7;
const MAX_DEPTH_OPACITY = 0.8;

const createWaterSheet = (source: SpriteSource) =>
  createSheet(source, { frameWidth: TILE_SIZE, drawWidth: CELL_SIZE });

const SHEETS = {
  water: createWaterSheet(SPRITE_SOURCES.tilesWater),
  waterSurface: createWaterSheet(SPRITE_SOURCES.tilesWaterSurface),
};

export const WATER_SHEETS = Object.values(SHEETS);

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
export function createWaterLayer(resources: WorldDrawerResources) {
  const waterPaint = resources.paint.copy();
  waterPaint.setAlphaf(WATER_OPACITY);
  const depthShade = createDepthShade(MAX_DEPTH_OPACITY);
  const batches = createSheetBatches(resources, WATER_SHEETS);

  const layer = createTileLayer((canvas, block, entities) => {
    const { map, surfaceRow } = entities;

    depthShade.measure(entities);
    const getSheet = (column: number, level: number) =>
      getWaterSheet(map, surfaceRow, map.length - 1 - level, column);

    forEachBlockCell(block, map[0].length, map.length, (column, level) => {
      const sheet = getSheet(column, level);

      if (sheet) {
        batches.add(sheet, 0, column * CELL_SIZE, -(level + 1) * CELL_SIZE, CELL_SIZE);
      }
    });
    batches.draw(canvas, waterPaint);

    forEachBlockCell(block, map[0].length, map.length, (column, level) => {
      if (getSheet(column, level) !== SHEETS.water) return;

      canvas.drawRect(
        {
          x: column * CELL_SIZE,
          y: -(level + 1) * CELL_SIZE,
          width: CELL_SIZE,
          height: CELL_SIZE,
        },
        depthShade.paint,
      );
    });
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
