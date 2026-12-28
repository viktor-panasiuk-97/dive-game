import { CELL_SIZE, type GameEntities, HEAP_SIZE } from '@/game/entities';
import { mutateLoadTrunk } from '@/game/systems/loadTrunk';
import { isGround } from '@/utils/isGround';
import { defineStaticItem } from './types';

const SINK_SPEED = 0.3; // world px / ms

/** World y the heap rests at: on the ground below it or on the heap under it. */
function getRestY({ map, heaps }: GameEntities, index: number) {
  const { column, y } = heaps[index];
  let level = Math.floor(y / CELL_SIZE);

  while (level > 0 && !isGround(map[map.length - level]?.[column])) level--;

  let restY = level * CELL_SIZE;

  for (let below = 0; below < index; below++) {
    if (heaps[below].column === column) restY = Math.max(restY, heaps[below].y + CELL_SIZE);
  }

  return restY;
}

/** Fallen heaps sink, and the submarine loads the ones it touches into the trunk. */
export const HEAPS = defineStaticItem<GameEntities['heaps'][number]>({
  tick: (entities, delta) => {
    const { heaps } = entities;

    // Lowest first, so a heap rests on the already moved one below it.
    heaps.sort((first, second) => first.y - second.y);

    for (let index = 0; index < heaps.length; index++) {
      const heap = heaps[index];

      heap.y = Math.max(getRestY(entities, index), heap.y - SINK_SPEED * delta);
    }
  },
  getItems: (entities) => entities.heaps,
  isColliding: (_entities, { left, right, bottom, top }, heap) => {
    const x = heap.column * CELL_SIZE + (CELL_SIZE - HEAP_SIZE.width) / 2;

    return (
      left < x + HEAP_SIZE.width && right > x && bottom < heap.y + HEAP_SIZE.height && top > heap.y
    );
  },
  onCollide: (entities, heap) => {
    heap.amount -= mutateLoadTrunk(entities, heap.resource, heap.amount);

    if (heap.amount === 0) entities.heaps.splice(entities.heaps.indexOf(heap), 1);
  },
});
