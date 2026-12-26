import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE } from '@/game/entities';

/** Whether a square box (bottom left corner, world px, y up) covers any ground cell. */
export function overlapsGround(map: readonly string[], x: number, y: number, size: number) {
  const lastColumn = Math.ceil((x + size) / CELL_SIZE) - 1;
  const lastLevel = Math.ceil((y + size) / CELL_SIZE) - 1;

  for (let level = Math.floor(y / CELL_SIZE); level <= lastLevel; level++) {
    for (let column = Math.floor(x / CELL_SIZE); column <= lastColumn; column++) {
      if (map[map.length - 1 - level]?.[column] === LEVEL_CHARS.ground) return true;
    }
  }

  return false;
}
