import type { GameEntities } from '@/game/entities';
import { getCellCenter } from './getCellCenter';
import { hasCellContent } from './hasCellContent';

/** The cells with something in them whose centers are within `range` of the point (world px). */
export function getRadarMarks(
  entities: Pick<GameEntities, 'map' | 'heaps' | 'fish'>,
  x: number,
  y: number,
  range: number,
) {
  return entities.map.flatMap((row, index) => {
    const level = entities.map.length - 1 - index;

    return Array.from(row, (_, column) => ({ column, level })).filter(
      ({ column }) =>
        Math.hypot(getCellCenter(column) - x, getCellCenter(level) - y) <= range &&
        hasCellContent(entities, column, level),
    );
  });
}
