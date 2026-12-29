import { mutateMoveInGrid } from '@engine/collections/gridIndex';

import { CELL_SIZE, type GameEntities, HEAP_SIZE } from '@/game/entities';
import type { Heap } from '@/game/entityTypes';
import { mutateFillInArea } from '@/game/gridArea';
import { mutateRemoveHeap } from '@/game/heapGrid';
import { mutateLoadTrunk } from '@/game/systems/loadTrunk';
import { getCellChar } from '@/utils/getCellChar';
import { isGround } from '@/utils/isGround';
import { defineStaticItem } from './types';

const SINK_SPEED = 0.3; // world px / ms

/** World y the heap rests at: on the ground below it or on the heap under it. */
function getRestY({ map, heaps }: GameEntities, index: number) {
  const { column, y } = heaps[index];
  let level = Math.floor(y / CELL_SIZE);

  while (level > 0 && !isGround(getCellChar(map, column, level - 1))) level--;

  let restY = level * CELL_SIZE;

  for (let below = 0; below < index; below++) {
    if (heaps[below].column === column) restY = Math.max(restY, heaps[below].y + CELL_SIZE);
  }

  return restY;
}

const byHeight = (first: { y: number }, second: { y: number }) => first.y - second.y;

const nearby: Heap[] = [];
const area = { left: 0, right: 0, bottom: 0, top: 0 };

/** Fallen heaps sink, and the submarine loads the ones it touches into the trunk. */
export const HEAPS = defineStaticItem<Heap>({
  tick: (entities, delta) => {
    // The loop's first frame has no delta: nothing sinks on it, so it says nothing about rest.
    if (entities.heapsSettled || delta === 0) return;

    const { heaps } = entities;
    let isSettled = true;

    // Lowest first, so a heap rests on the already moved one below it.
    heaps.sort(byHeight);

    for (let index = 0; index < heaps.length; index++) {
      const heap = heaps[index];

      const y = Math.max(getRestY(entities, index), heap.y - SINK_SPEED * delta);

      if (y !== heap.y) isSettled = false;

      heap.y = y;
      mutateMoveInGrid(entities.heapGrid, heap, heap.column, Math.floor(y / CELL_SIZE));
    }

    entities.heapsSettled = isSettled;
  },
  getItems: ({ heapGrid }, { left, right, bottom, top }) => {
    // A heap is listed by its bottom cell and may reach into the one above.
    area.left = left;
    area.right = right;
    area.bottom = bottom - HEAP_SIZE.height;
    area.top = top;
    mutateFillInArea(nearby, heapGrid, area);

    return nearby;
  },
  isColliding: (_entities, { left, right, bottom, top }, heap) => {
    const x = heap.column * CELL_SIZE + (CELL_SIZE - HEAP_SIZE.width) / 2;

    return (
      left < x + HEAP_SIZE.width && right > x && bottom < heap.y + HEAP_SIZE.height && top > heap.y
    );
  },
  onCollide: (entities, heap) => {
    heap.amount -= mutateLoadTrunk(entities, heap.resource, heap.amount);

    if (heap.amount === 0) {
      mutateRemoveHeap(entities, heap);
      heap.elapsed = 0;
      entities.takenHeaps.push(heap);
      entities.heapsSettled = false;
    }
  },
});
