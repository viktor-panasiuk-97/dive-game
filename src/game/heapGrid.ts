import {
  createGridIndex,
  mutateAddToGrid,
  mutateRemoveFromGrid,
} from '@engine/collections/gridIndex';

import { CELL_SIZE, type GameEntities } from './entities';
import type { Heap } from './entityTypes';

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
