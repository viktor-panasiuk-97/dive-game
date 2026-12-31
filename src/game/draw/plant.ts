import { LEVEL_CHARS } from '@/game/chars';
import { toCharCodes } from '@/game/charsInView';
import { CELL_SIZE } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { getCellCenter } from '@/utils/getCellCenter';
import { getPlantVariant } from '@/utils/getPlantVariant';
import type { CellSprite } from './cellSprites';
import { createSheet } from './sheet';
import type { WorldObject } from './worldObject';

const FRAME_SIZE = 200; // sheet px
const COLUMNS = 5;
const ROWS = 2;
export const ROOT_DEPTH = 8; // world px

/** The bigger the plant, the slower and further it sways. */
export const PLANT_SIZES = [
  { size: 90, sway: 0.04, period: 3000 },
  { size: 125, sway: 0.05, period: 3500 },
  { size: 160, sway: 0.06, period: 4000 },
]; // world px, part of the height, ms
const PHASE_STEP = 0.7; // rad per column

const MAX_SIZE = Math.max(...PLANT_SIZES.map(({ size }) => size));

const PLANT_SHEET = createSheet(SPRITE_SOURCES.objectsPlantsSheet, {
  frameWidth: FRAME_SIZE,
  columns: COLUMNS,
  rows: ROWS,
  drawWidth: MAX_SIZE,
});

/** The still plants, each in the middle of its cell and slightly rooted into the ground. */
export const PLANT_SPRITE: CellSprite = {
  char: LEVEL_CHARS.plant,
  sheet: PLANT_SHEET,
  overhang: MAX_SIZE + ROOT_DEPTH - CELL_SIZE,
  getFrame: (column, level) => {
    const { type, size } = getPlantVariant(column, level, COLUMNS * ROWS, PLANT_SIZES.length);

    return { frame: type, size: PLANT_SIZES[size].size, bottom: -ROOT_DEPTH };
  },
};

type Plant = {
  row: number; // in the map
  x: number; // canvas px of the root
  y: number;
  size: number;
  sway: number;
  speed: number; // rad per ms
  phase: number; // rad
  frameColumn: number;
  frameRow: number;
};

/** The plants of each map column, with all that doesn't change from frame to frame. */
function findPlants(map: readonly string[]) {
  const plants: Plant[][] = Array.from(map[0], () => []);

  map.forEach((cells, row) => {
    const level = map.length - 1 - row;

    for (
      let column = cells.indexOf(LEVEL_CHARS.plant);
      column !== -1;
      column = cells.indexOf(LEVEL_CHARS.plant, column + 1)
    ) {
      const variant = getPlantVariant(column, level, COLUMNS * ROWS, PLANT_SIZES.length);
      const { size, sway, period } = PLANT_SIZES[variant.size];

      plants[column].push({
        row,
        x: getCellCenter(column),
        y: -level * CELL_SIZE,
        size,
        sway,
        speed: (Math.PI * 2) / period,
        phase: -column * PHASE_STEP,
        frameColumn: variant.type % COLUMNS,
        frameRow: Math.floor(variant.type / COLUMNS),
      });
    }
  });

  return plants;
}

/** The plants in view swaying in the current, drawn instead of `PLANT_SPRITE`. */
export const SWAYING_PLANT_OBJECT: WorldObject = {
  chars: toCharCodes(LEVEL_CHARS.plant),
  createDrawer: (drawSprite) => {
    let plantsMap: readonly string[] | null = null;
    let plants: Plant[][] = [];

    return (canvas, { map }, now, view) => {
      // Plants are only removed during a dive, so they are looked up once
      if (map !== plantsMap) {
        plants = findPlants(map);
        plantsMap = map;
      }

      // Even a swaying plant stays within its column
      const firstColumn = Math.max(0, Math.floor(view.left / CELL_SIZE));
      const lastColumn = Math.min(plants.length, Math.ceil(view.right / CELL_SIZE));
      let isSaved = false;
      let canvasSkew = 0;

      for (let column = firstColumn; column < lastColumn; column++) {
        for (const plant of plants[column]) {
          const { x, y, size } = plant;

          if (y + ROOT_DEPTH < -view.top || y + ROOT_DEPTH - size > -view.bottom) continue;
          if (map[plant.row][column] !== LEVEL_CHARS.plant) continue;

          if (!isSaved) {
            canvas.save();
            isSaved = true;
          }

          // Skews add up, so one call turns the last plant's skew into this one's. The canvas is
          // skewed around its origin: `skew * y` moves the root back to its place.
          const skew = Math.sin(now * plant.speed + plant.phase) * plant.sway;

          canvas.skew(skew - canvasSkew, 0);
          canvasSkew = skew;
          drawSprite(
            canvas,
            PLANT_SHEET,
            plant.frameColumn,
            plant.frameRow,
            x - size / 2 - skew * y,
            y + ROOT_DEPTH - size,
            size,
            size,
          );
        }
      }

      if (isSaved) canvas.restore();
    };
  },
};
