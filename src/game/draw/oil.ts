import type { SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { VisibleArea } from '@engine/loop/visibleRange';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities, OIL_FLOW_DURATION } from '@/game/entities';
import type { OilDrop } from '@/game/entityTypes';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { getGroundTileIndex } from '@/utils/getGroundTileIndex';
import { isGround } from '@/utils/isGround';
import { createOilGlints } from './oilGlints';
import { createSheet } from './sheet';
import { createSheetBatches } from './sheetBatches';
import { createTileLayer, forEachBlockCell, TILE_SIZE } from './tileGrid';

const HALF_CELL = CELL_SIZE / 2; // world px
const START_SCALE = 0.3; // of a drop leaving the source

export const OIL_SHEET = createSheet(SPRITE_SOURCES.tilesOilSheet, {
  frameWidth: TILE_SIZE,
  columns: 4,
  rows: 4,
  drawWidth: CELL_SIZE,
});

/** Tiles of a lone cell: its bottom left, bottom right, top left and top right corners. */
const BLOB_CORNERS = [
  { x: 0, y: 0, index: 4 },
  { x: 1, y: 0, index: 8 },
  { x: 0, y: 1, index: 1 },
  { x: 1, y: 1, index: 2 },
];

/**
 * The spilled oil, between the water and the ground: a cached tile layer of the taken cells and the
 * drops flowing to theirs, drawn every frame, as are the glints over the cells.
 */
export function createOilLayer(resources: WorldDrawerResources, hasGlints: boolean) {
  const batches = createSheetBatches(resources, [OIL_SHEET]);
  const glints = hasGlints ? createOilGlints() : null;

  const addTile = (column: number, level: number, index: number) =>
    batches.add(
      OIL_SHEET,
      index,
      column * CELL_SIZE - HALF_CELL,
      -level * CELL_SIZE - HALF_CELL,
      CELL_SIZE,
    );

  const layer = createTileLayer((canvas, block, { map }) => {
    const isOil = (row: number, column: number) => map[row][column] === LEVEL_CHARS.oil;
    const isOilOrGround = (row: number, column: number) =>
      isOil(row, column) || isGround(map[row][column]);

    // Cell corners: one more than the cells on each axis
    forEachBlockCell(block, map[0].length + 1, map.length + 1, (column, level) => {
      if (getGroundTileIndex(map, column, level, isOil) === 0) return;

      // The oil runs on under the ground, so no water shows between them.
      addTile(column, level, getGroundTileIndex(map, column, level, isOilOrGround));
    });
    batches.draw(canvas, resources.paint);
  }, HALF_CELL);

  const drawDrop = (canvas: SkCanvas, { path, elapsed }: OilDrop) => {
    // It grows in the source's cell first, then moves a cell at a time.
    const steps = Math.min(elapsed / OIL_FLOW_DURATION, path.length);
    const scale = START_SCALE + (1 - START_SCALE) * Math.min(steps, 1);
    const moved = Math.max(steps - 1, 0);
    const from = path[Math.floor(moved)];
    const to = path[Math.min(Math.floor(moved) + 1, path.length - 1)];
    const part = moved % 1;
    const x = (from.column + (to.column - from.column) * part + 0.5) * CELL_SIZE;
    const y = -(from.level + (to.level - from.level) * part + 0.5) * CELL_SIZE;

    canvas.save();
    canvas.translate(x, y);
    canvas.scale(scale, scale);
    canvas.translate(-(from.column + 0.5) * CELL_SIZE, (from.level + 0.5) * CELL_SIZE);

    for (let index = 0; index < BLOB_CORNERS.length; index++) {
      const corner = BLOB_CORNERS[index];

      addTile(from.column + corner.x, from.level + corner.y, corner.index);
    }

    batches.draw(canvas, resources.paint);
    canvas.restore();
  };

  return {
    /** A cell is drawn by the tiles of its four corners. */
    invalidateAt: (x: number, y: number) => {
      layer.invalidateAt(x, y);
      layer.invalidateAt(x + CELL_SIZE, y);
      layer.invalidateAt(x, y + CELL_SIZE);
      layer.invalidateAt(x + CELL_SIZE, y + CELL_SIZE);
    },
    draw: (canvas: SkCanvas, view: VisibleArea, entities: GameEntities, now: number) => {
      layer.draw(canvas, view, entities);
      glints?.draw(canvas, view, entities.map, now, resources.paint);

      for (let index = 0; index < entities.oilDrops.length; index++) {
        drawDrop(canvas, entities.oilDrops[index]);
      }
    },
    dispose: () => {
      layer.dispose();
      glints?.dispose();
    },
  };
}
