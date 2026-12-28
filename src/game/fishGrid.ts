import { createGridIndex, forEachInCells, mutateAddToGrid } from '@engine/collections/gridIndex';
import { mutateFillVisibleCells, type VisibleArea } from '@engine/loop/visibleRange';

import { CELL_SIZE, type GameEntities } from './entities';

type Fish = GameEntities['fish'][number];

const cells = { firstColumn: 0, lastColumn: 0, firstRow: 0, lastRow: 0 };
const addTo = (out: Fish[], fish: Fish) => out.push(fish);

/** The fish listed by the cell of their center; sets their `column` and `row`. */
export function createFishGrid(fish: Fish[]) {
  const grid = createGridIndex<Fish>();

  for (const item of fish) {
    item.column = Math.floor(item.x / CELL_SIZE);
    item.row = item.level;
    mutateAddToGrid(grid, item);
  }

  return grid;
}

/** Refills `out` with the fish whose cell touches the area. */
export function mutateFillFishInArea(
  out: Fish[],
  grid: GameEntities['fishGrid'],
  area: VisibleArea,
) {
  out.length = 0;
  mutateFillVisibleCells(cells, area, CELL_SIZE, CELL_SIZE);
  forEachInCells(grid, cells, out, addTo);
}
