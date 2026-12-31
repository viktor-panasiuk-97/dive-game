import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { getPlantVariant } from '@/utils/getPlantVariant';
import type { CellSprite } from './cellSprites';
import { PLANT_SIZES, ROOT_DEPTH } from './plant';
import { createSheet } from './sheet';

const FRAME_SIZE = 200; // sheet px
const COLUMNS = 7;
const ROWS = 2;

const SCALE = 2; // times the plant of the same size
const MAX_SIZE = SCALE * Math.max(...PLANT_SIZES.map(({ size }) => size));

/** Corals and rocks, each in the middle of its two cells and slightly rooted into the ground. */
export const DECOR_SPRITE: CellSprite = {
  char: LEVEL_CHARS.decor,
  sheet: createSheet(SPRITE_SOURCES.objectsDecorSheet, {
    frameWidth: FRAME_SIZE,
    columns: COLUMNS,
    rows: ROWS,
    drawWidth: MAX_SIZE,
  }),
  offsetX: CELL_SIZE / 2,
  // It sticks out of its block upwards, and to the right when its two cells are in two blocks
  overhang: Math.max(MAX_SIZE + ROOT_DEPTH - CELL_SIZE, MAX_SIZE / 2),
  getFrame: (column, level) => {
    const { type, size } = getPlantVariant(column, level, COLUMNS * ROWS, PLANT_SIZES.length);

    return { frame: type, size: SCALE * PLANT_SIZES[size].size, bottom: -ROOT_DEPTH };
  },
};
