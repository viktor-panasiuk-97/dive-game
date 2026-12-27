import { LEVEL_CHARS } from '@/game/chars';
import { isPlainGround } from './isGround';

const ROCK_CHANCE = 0.03; // per plain ground cell

/** The map with rocks randomly put in plain ground cells under the top ground row; `random` returns 0 to 1. */
export function placeRocks(map: readonly string[], random: () => number) {
  const surfaceRow = map.findIndex((row) => Array.from(row).some(isPlainGround));

  return map.map((row, rowIndex) =>
    Array.from(row, (char) =>
      rowIndex > surfaceRow && isPlainGround(char) && random() < ROCK_CHANCE
        ? LEVEL_CHARS.rock
        : char,
    ).join(''),
  );
}
