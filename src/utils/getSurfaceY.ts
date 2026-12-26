import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, SUBMARINE_SIZE } from '@/game/entities';

/** Frame y of the submarine floating at the water surface, the highest it can swim. */
export function getSurfaceY(map: readonly string[]) {
  const surfaceRow = map.findIndex((row) => row.includes(LEVEL_CHARS.water));

  return (map.length - surfaceRow) * CELL_SIZE - SUBMARINE_SIZE;
}
