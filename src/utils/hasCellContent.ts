import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities, HEAP_SIZE } from '@/game/entities';
import { getResource } from './getResource';
import { isMine } from './isMine';

/** Whether the cell holds a resource, a gasoline can, a chest, a mine, a plant, a fallen heap or a fish. */
export function hasCellContent(
  { map, heaps, fish }: Pick<GameEntities, 'map' | 'heaps' | 'fish'>,
  column: number,
  level: number,
) {
  const char = map[map.length - 1 - level][column];

  return (
    !!getResource(char) ||
    isMine(char) ||
    char === LEVEL_CHARS.gasoline ||
    char === LEVEL_CHARS.chest ||
    char === LEVEL_CHARS.shownChest ||
    char === LEVEL_CHARS.plant ||
    heaps.some(
      (heap) =>
        heap.column === column && Math.floor((heap.y + HEAP_SIZE.height / 2) / CELL_SIZE) === level,
    ) ||
    fish.some((item) => item.level === level && Math.floor(item.x / CELL_SIZE) === column)
  );
}
