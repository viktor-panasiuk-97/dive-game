import {
  createGridIndex,
  forEachInCells,
  mutateAddToGrid,
  mutateRemoveFromGrid,
} from '@engine/collections/gridIndex';
import { mutateFillVisibleCells, type VisibleArea } from '@engine/loop/visibleRange';

import { CELL_SIZE, type GameEntities } from './entities';

type Heap = GameEntities['heaps'][number];

const cells = { firstColumn: 0, lastColumn: 0, firstRow: 0, lastRow: 0 };
const addTo = (out: Heap[], heap: Heap) => out.push(heap);

/** The heaps listed by the cell of their bottom; sets their `row`. */
export function createHeapGrid(heaps: Heap[]) {
  const grid = createGridIndex<Heap>();

  for (const heap of heaps) {
    heap.row = Math.floor(heap.y / CELL_SIZE);
    mutateAddToGrid(grid, heap);
  }

  return grid;
}

export function mutateAddHeap({ heaps, heapGrid }: GameEntities, heap: Heap) {
  heaps.push(heap);
  mutateAddToGrid(heapGrid, heap);
}

export function mutateRemoveHeap({ heaps, heapGrid }: GameEntities, heap: Heap) {
  heaps.splice(heaps.indexOf(heap), 1);
  mutateRemoveFromGrid(heapGrid, heap);
}

/** Refills `out` with the heaps whose cell touches the area. */
export function mutateFillHeapsInArea(
  out: Heap[],
  grid: GameEntities['heapGrid'],
  area: VisibleArea,
) {
  out.length = 0;
  mutateFillVisibleCells(cells, area, CELL_SIZE, CELL_SIZE);
  forEachInCells(grid, cells, out, addTo);
}
