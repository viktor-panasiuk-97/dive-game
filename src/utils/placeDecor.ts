import { LEVEL_CHARS } from '@/game/chars';
import { isGround } from './isGround';

const DECOR_CHANCE = 0.25; // per column with free water on the seabed

/** The map with decor randomly put on the seabed, never in a plant's cell; `random` returns 0 to 1. */
export function placeDecor(map: readonly string[], random: () => number) {
  const cells = map.map((row) => Array.from(row));

  for (let column = 0; column < cells[0].length; column++) {
    const seabedRow = cells.findIndex((row) => isGround(row[column]));
    const above = cells[seabedRow - 1];

    if (above?.[column] === LEVEL_CHARS.water && random() < DECOR_CHANCE) {
      above[column] = LEVEL_CHARS.decor;
    }
  }

  return cells.map((row) => row.join(''));
}
