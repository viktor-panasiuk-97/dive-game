import { CELL_SIZE } from '@/game/entities';
import type { Bounds } from './types';

export type Cell = { column: number; level: number };

/** Cells closer than `margin` to the bounds on each axis. */
export function getCellsAround({ left, right, bottom, top }: Bounds, margin: number) {
  const cells: Cell[] = [];

  for (
    let level = Math.floor((bottom - margin) / CELL_SIZE);
    level * CELL_SIZE < top + margin;
    level++
  ) {
    for (
      let column = Math.floor((left - margin) / CELL_SIZE);
      column * CELL_SIZE < right + margin;
      column++
    ) {
      cells.push({ column, level });
    }
  }

  return cells;
}
