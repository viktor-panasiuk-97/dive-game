import { BlendMode } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { SpriteSource } from '@engine/ui/Sprite';

import { CELL_SIZE } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import type { GroundType } from '@/utils/getGroundTypes';
import { createDepthShade } from './depthShade';
import { forEachGroundTypeTile, GROUND_LAYERS } from './groundTypeTiles';
import { createSheet, type FrameSheet } from './sheet';
import { createSheetBatches } from './sheetBatches';
import { BLOCK_SIZE, createTileLayer, forEachBlockCell, TILE_SIZE } from './tileGrid';

const SHEET_COLUMNS = 4;
const SHEET_ROWS = 4;
const MAX_DEPTH_OPACITY = 0.5;
const HALF_CELL = CELL_SIZE / 2; // world px

const createGroundSheet = (source: SpriteSource) =>
  createSheet(source, {
    frameWidth: TILE_SIZE,
    columns: SHEET_COLUMNS,
    rows: SHEET_ROWS,
    drawWidth: CELL_SIZE,
  });

const SHEETS: Record<GroundType, FrameSheet> = {
  ground: createGroundSheet(SPRITE_SOURCES.tilesGroundSheet),
  sand: createGroundSheet(SPRITE_SOURCES.tilesSandSheet),
  clay: createGroundSheet(SPRITE_SOURCES.tilesClaySheet),
  stone: createGroundSheet(SPRITE_SOURCES.tilesStoneSheet),
  basalt: createGroundSheet(SPRITE_SOURCES.tilesBasaltSheet),
  gravel: createGroundSheet(SPRITE_SOURCES.tilesGravelSheet),
};

export const GROUND_SHEETS = Object.values(SHEETS);

/** Ground layer: tiles are centered on the cell corners, so their edges follow the cell borders, colored by ground type and darkening with depth. */
export function createGroundLayer(resources: WorldDrawerResources) {
  const depthShade = createDepthShade(MAX_DEPTH_OPACITY);
  depthShade.paint.setBlendMode(BlendMode.SrcATop);
  const batches = createSheetBatches(
    resources,
    GROUND_LAYERS.map((type) => SHEETS[type]),
  );

  const layer = createTileLayer((canvas, block, entities) => {
    const { map } = entities;

    depthShade.measure(entities);
    // TODO: this layer lowers average FPS on weak devices (Nokia G11); shade the ground without it.
    canvas.saveLayer();

    // Cell corners: one more than the cells on each axis
    forEachBlockCell(block, map[0].length + 1, map.length + 1, (column, level) => {
      forEachGroundTypeTile(entities, column, level, (index, type) => {
        batches.add(
          SHEETS[type],
          index,
          column * CELL_SIZE - HALF_CELL,
          -level * CELL_SIZE - HALF_CELL,
          CELL_SIZE,
        );
      });
    });
    batches.draw(canvas, resources.paint);

    canvas.drawRect(
      {
        x: block.left - HALF_CELL,
        y: -block.top - HALF_CELL,
        width: BLOCK_SIZE + CELL_SIZE,
        height: BLOCK_SIZE + CELL_SIZE,
      },
      depthShade.paint,
    );
    canvas.restore();
  }, HALF_CELL);

  return {
    ...layer,
    /** A cell is drawn by the tiles of its four corners. */
    invalidateAt: (x: number, y: number) => {
      layer.invalidateAt(x, y);
      layer.invalidateAt(x + CELL_SIZE, y);
      layer.invalidateAt(x, y + CELL_SIZE);
      layer.invalidateAt(x + CELL_SIZE, y + CELL_SIZE);
    },
    dispose: () => {
      layer.dispose();
      depthShade.dispose();
    },
  };
}
