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

const MAX_SIZE = Math.max(...PLANT_SIZES.map(({ size }) => size));

/** Corals and rocks in the sizes of the plants, standing on the ground like them. */
export const DECOR_SPRITE: CellSprite = {
  char: LEVEL_CHARS.decor,
  sheet: createSheet(SPRITE_SOURCES.objectsDecorSheet, {
    frameWidth: FRAME_SIZE,
    columns: COLUMNS,
    rows: ROWS,
    drawWidth: MAX_SIZE,
  }),
  overhang: MAX_SIZE + ROOT_DEPTH - CELL_SIZE,
  getFrame: (column, level) => {
    const { type, size } = getPlantVariant(column, level, COLUMNS * ROWS, PLANT_SIZES.length);

    return { frame: type, size: PLANT_SIZES[size].size, bottom: -ROOT_DEPTH };
  },
};
