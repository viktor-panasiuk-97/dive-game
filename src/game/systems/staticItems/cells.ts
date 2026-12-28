import { CELL_SIZE } from '@/game/entities';
import type { Bounds } from './types';

export type Cell = { column: number; level: number };

/**
 * Makes a lookup of the cells closer than `margin` to the bounds on each axis. It rebuilds its list
 * only once the bounds reach other cells; the list and its cells are reused by the next call.
 */
export function createCellsAround(margin: number) {
  const pool: Cell[] = [];
  const cells: Cell[] = [];
  let firstColumn = NaN;
  let lastColumn = NaN;
  let firstLevel = NaN;
  let lastLevel = NaN;

  return ({ left, right, bottom, top }: Bounds) => {
    const fromColumn = Math.floor((left - margin) / CELL_SIZE);
    const toColumn = Math.ceil((right + margin) / CELL_SIZE) - 1;
    const fromLevel = Math.floor((bottom - margin) / CELL_SIZE);
    const toLevel = Math.ceil((top + margin) / CELL_SIZE) - 1;

    if (
      fromColumn === firstColumn &&
      toColumn === lastColumn &&
      fromLevel === firstLevel &&
      toLevel === lastLevel
    ) {
      return cells;
    }

    firstColumn = fromColumn;
    lastColumn = toColumn;
    firstLevel = fromLevel;
    lastLevel = toLevel;

    let count = 0;

    for (let level = fromLevel; level <= toLevel; level++) {
      for (let column = fromColumn; column <= toColumn; column++) {
        const cell = (pool[count] ??= { column: 0, level: 0 });

        cell.column = column;
        cell.level = level;
        cells[count++] = cell;
      }
    }

    cells.length = count;

    return cells;
  };
}
