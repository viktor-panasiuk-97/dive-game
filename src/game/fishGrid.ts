import { createGridIndex, mutateAddToGrid } from '@engine/collections/gridIndex';

import type { FishStart } from '@/utils/extractFish';
import { getCellCenter } from '@/utils/getCellCenter';
import type { Fish } from './entityTypes';

/** The fish in the middle of its first cell, swimming to a random side. */
export const createFish = ({ kind, column, level, size, speed, from, to }: FishStart): Fish => ({
  kind,
  x: getCellCenter(column),
  size,
  speed,
  from: getCellCenter(from),
  to: getCellCenter(to),
  side: Math.random() < 0.5 ? -1 : 1,
  column,
  row: level,
});

/** The fish listed by the cell of their center. */
export function createFishGrid(fish: Fish[]) {
  const grid = createGridIndex<Fish>();

  for (const item of fish) mutateAddToGrid(grid, item);

  return grid;
}
