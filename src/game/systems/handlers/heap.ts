import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { CELL_SIZE, type GameEntities, HEAP_SIZE } from '@/game/entities';
import { getSubmarineBox } from '@/utils/getSubmarineBox';
import { isGround } from '@/utils/isGround';
import { mutateLoadTrunk } from '@/game/systems/loadTrunk';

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

/** Sinks the fallen heaps and loads the ones the submarine touches into the trunk. */
export const HeapHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { heaps, submarine } = entities;

  if (heaps.length === 0) return entities;

  const delta = clampFrameDelta(time.delta);
  const box = getSubmarineBox(submarine.pitch);
  const left = submarine.x + box.x;
  const right = left + box.width;
  const bottom = submarine.y + box.y;
  const top = bottom + box.height;
  const inset = (CELL_SIZE - HEAP_SIZE.width) / 2;

  // Lowest first, so a heap rests on the already moved one below it.
  heaps.sort((first, second) => first.y - second.y);

  for (let index = 0; index < heaps.length; index++) {
    const heap = heaps[index];

    heap.y = Math.max(getRestY(entities, index), heap.y - SINK_SPEED * delta);
  }

  for (let index = heaps.length - 1; index >= 0; index--) {
    const heap = heaps[index];
    const x = heap.column * CELL_SIZE + inset;

    if (
      left >= x + HEAP_SIZE.width ||
      right <= x ||
      bottom >= heap.y + HEAP_SIZE.height ||
      top <= heap.y
    ) {
      continue;
    }

    heap.amount -= mutateLoadTrunk(entities, heap.resource, heap.amount);

    if (heap.amount === 0) heaps.splice(index, 1);
  }

  return entities;
};
