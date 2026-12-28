import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { getPlantVariant } from '@/utils/getPlantVariant';
import { createSheet, type FrameSheet } from './sheet';
import { createSheetBatches } from './sheetBatches';
import { createTileLayer, forEachBlockCell } from './tileGrid';

type CellSprite = {
  /** Map char of the cells that get the sprite. */
  char: string;
  sheet: FrameSheet;
  overhang?: number; // world px
  /** The frame, its width and how far its bottom is above the bottom of the cell, in world px. */
  getFrame: (column: number, level: number) => { frame: number; size: number; bottom: number };
};

/** A single frame sprite in the middle of its cell. */
function createCellIcon(
  char: string,
  source: (typeof SPRITE_SOURCES)[keyof typeof SPRITE_SOURCES],
  frameSize: number,
  size: number,
): CellSprite {
  const icon = { frame: 0, size, bottom: (CELL_SIZE - size) / 2 };

  return {
    char,
    sheet: createSheet(source, { frameWidth: frameSize, drawWidth: size }),
    getFrame: () => icon,
  };
}

const PLANT_FRAME_SIZE = 200; // sheet px
const PLANT_COLUMNS = 5;
const PLANT_ROWS = 2;
const PLANT_SIZES = [90, 125, 160]; // world px
const PLANT_ROOT_DEPTH = 8; // world px
const MAX_PLANT_SIZE = Math.max(...PLANT_SIZES);

/** Each plant stands in the middle of its cell, slightly rooted into the ground. */
const PLANT: CellSprite = {
  char: LEVEL_CHARS.plant,
  sheet: createSheet(SPRITE_SOURCES.objectsPlantsSheet, {
    frameWidth: PLANT_FRAME_SIZE,
    columns: PLANT_COLUMNS,
    rows: PLANT_ROWS,
    drawWidth: MAX_PLANT_SIZE,
  }),
  overhang: MAX_PLANT_SIZE + PLANT_ROOT_DEPTH - CELL_SIZE,
  getFrame: (column, level) => {
    const { type, size } = getPlantVariant(
      column,
      level,
      PLANT_COLUMNS * PLANT_ROWS,
      PLANT_SIZES.length,
    );

    return { frame: type, size: PLANT_SIZES[size], bottom: -PLANT_ROOT_DEPTH };
  },
};

/** A big broken rock over each cell with a showing boulder. */
const ROCK = createCellIcon(LEVEL_CHARS.shownRock, SPRITE_SOURCES.tilesBlockedRock, 200, CELL_SIZE);
const GASOLINE = createCellIcon(LEVEL_CHARS.gasoline, SPRITE_SOURCES.objectsGasoline, 100, 60);
/** A chest where the drill has found one. */
const CHEST = createCellIcon(LEVEL_CHARS.shownChest, SPRITE_SOURCES.tilesChest, 150, 140);

/** In drawing order. */
export const CELL_SPRITES = [PLANT, GASOLINE, ROCK, CHEST];

/** A layer with the sprite on each of its cells. */
export function createCellSpriteLayer(
  resources: WorldDrawerResources,
  { char, sheet, overhang, getFrame }: CellSprite,
) {
  const batches = createSheetBatches(resources, [sheet]);

  return createTileLayer((canvas, block, { map }) => {
    forEachBlockCell(block, map[0].length, map.length, (column, level) => {
      if (map[map.length - 1 - level][column] !== char) return;

      const { frame, size, bottom } = getFrame(column, level);

      batches.add(
        sheet,
        frame,
        (column + 0.5) * CELL_SIZE - size / 2,
        -level * CELL_SIZE - bottom - size,
        size,
      );
    });
    batches.draw(canvas, resources.paint);
  }, overhang);
}
