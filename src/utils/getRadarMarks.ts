import { CELL_SIZE, type GameEntities } from '@/game/entities';
import type { Cell } from '@/game/entityTypes';
import { getCellCenter } from './getCellCenter';
import { hasCellContent } from './hasCellContent';

/** The cells with something in them whose centers are within `range` of the point (world px). */
export function getRadarMarks(
  entities: Pick<GameEntities, 'map' | 'heapGrid' | 'fishGrid'>,
  x: number,
  y: number,
  range: number,
) {
  const { map } = entities;
  const firstColumn = Math.max(0, Math.floor((x - range) / CELL_SIZE));
  const lastColumn = Math.min(map[0].length - 1, Math.floor((x + range) / CELL_SIZE));
  const firstLevel = Math.max(0, Math.floor((y - range) / CELL_SIZE));
  const lastLevel = Math.min(map.length - 1, Math.floor((y + range) / CELL_SIZE));
  const marks: Cell[] = [];

  for (let level = firstLevel; level <= lastLevel; level++) {
    for (let column = firstColumn; column <= lastColumn; column++) {
      const isInRange = Math.hypot(getCellCenter(column) - x, getCellCenter(level) - y) <= range;

      if (isInRange && hasCellContent(entities, column, level)) marks.push({ column, level });
    }
  }

  return marks;
}
