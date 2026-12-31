import { getCellBucket } from '@engine/collections/gridIndex';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities, HEAP_SIZE } from '@/game/entities';
import type { Heap } from '@/game/entityTypes';
import { getCellChar } from './getCellChar';
import { getResource } from './getResource';
import { isMine } from './isMine';
import { isSeabedGrowth } from './isSeabedGrowth';

/** Whether the middle of a heap is in the cell. A heap is listed by its bottom, which may be in the cell below. */
function hasHeap(heapGrid: GameEntities['heapGrid'], column: number, level: number) {
  const isInCell = ({ y }: Heap) => Math.floor((y + HEAP_SIZE.height / 2) / CELL_SIZE) === level;

  return (
    !!getCellBucket(heapGrid, column, level)?.some(isInCell) ||
    !!getCellBucket(heapGrid, column, level - 1)?.some(isInCell)
  );
}

/**
 * Whether the cell holds a resource, an oil source, a gasoline can, a chest, a mine, a plant, decor,
 * a fallen heap or a fish.
 */
export function hasCellContent(
  { map, heapGrid, fishGrid }: Pick<GameEntities, 'map' | 'heapGrid' | 'fishGrid'>,
  column: number,
  level: number,
) {
  const char = getCellChar(map, column, level);

  return (
    !!getResource(char) ||
    isMine(char) ||
    char === LEVEL_CHARS.oilSource ||
    char === LEVEL_CHARS.gasoline ||
    char === LEVEL_CHARS.chest ||
    char === LEVEL_CHARS.shownChest ||
    isSeabedGrowth(char) ||
    hasHeap(heapGrid, column, level) ||
    !!getCellBucket(fishGrid, column, level)?.length
  );
}
