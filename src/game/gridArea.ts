import { forEachInCells, type GridIndex, type GridItem } from '@engine/collections/gridIndex';
import { mutateFillVisibleCells, type VisibleArea } from '@engine/loop/visibleRange';

import { CELL_SIZE } from './entities';

const cells = { firstColumn: 0, lastColumn: 0, firstRow: 0, lastRow: 0 };
const addTo = <Item>(out: Item[], item: Item) => out.push(item);

/** Refills `out` with the grid's items whose cell touches the area. */
export function mutateFillInArea<Item extends GridItem>(
  out: Item[],
  grid: GridIndex<Item>,
  area: VisibleArea,
) {
  out.length = 0;
  mutateFillVisibleCells(cells, area, CELL_SIZE, CELL_SIZE);
  forEachInCells(grid, cells, out, addTo);
}
