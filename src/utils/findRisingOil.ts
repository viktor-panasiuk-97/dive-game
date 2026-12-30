import { LEVEL_CHARS } from '@/game/chars';
import type { OilDrop } from '@/game/entityTypes';
import { isOilHeadedTo } from './isOilHeadedTo';

/** Whether there is free water above the cell or above the oil beside it. */
function canRise(map: readonly string[], column: number, row: number, drops: readonly OilDrop[]) {
  const above = map[row - 1];

  if (!above) return false;

  const level = map.length - row; // of the row above

  for (let side = -1; side <= 1; side += 2) {
    for (let x = column; map[row][x] === LEVEL_CHARS.oil; x += side) {
      if (above[x] === LEVEL_CHARS.water && !isOilHeadedTo(drops, x, level)) return true;
    }
  }

  return false;
}

/** The lowest oil cell that has somewhere higher to float to, if there is one. */
export function findRisingOil(map: readonly string[], drops: readonly OilDrop[]) {
  for (let row = map.length - 1; row >= 0; row--) {
    for (
      let column = map[row].indexOf(LEVEL_CHARS.oil);
      column >= 0;
      column = map[row].indexOf(LEVEL_CHARS.oil, column + 1)
    ) {
      if (canRise(map, column, row, drops)) return { column, level: map.length - 1 - row };
    }
  }

  return null;
}
