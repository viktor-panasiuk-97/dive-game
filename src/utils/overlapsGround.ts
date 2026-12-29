import { CELL_SIZE } from '@/game/entities';
import { getCellChar } from './getCellChar';
import { isGround } from './isGround';

/** Whether a box (bottom left corner, world px, y up) covers any ground cell. */
export function overlapsGround(
  map: readonly string[],
  x: number,
  y: number,
  width: number,
  height: number,
) {
  const lastColumn = Math.ceil((x + width) / CELL_SIZE) - 1;
  const lastLevel = Math.ceil((y + height) / CELL_SIZE) - 1;

  for (let level = Math.floor(y / CELL_SIZE); level <= lastLevel; level++) {
    for (let column = Math.floor(x / CELL_SIZE); column <= lastColumn; column++) {
      if (isGround(getCellChar(map, column, level))) return true;
    }
  }

  return false;
}
