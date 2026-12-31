import { LEVEL_CHARS } from '@/game/chars';
import { isGround } from './isGround';

const DECOR_CHANCE = 0.25; // per pair of columns with free water on a level seabed

/**
 * The map with decor randomly put on the seabed, two cells wide and never in a plant's cell;
 * `random` returns 0 to 1.
 */
export function placeDecor(map: readonly string[], random: () => number) {
  const cells = map.map((row) => Array.from(row));
  const seabedRows = Array.from(cells[0], (_, column) =>
    cells.findIndex((row) => isGround(row[column])),
  );

  for (let column = 0; column < seabedRows.length - 1; column++) {
    const above = cells[seabedRows[column] - 1];

    if (
      seabedRows[column + 1] === seabedRows[column] &&
      above?.[column] === LEVEL_CHARS.water &&
      above[column + 1] === LEVEL_CHARS.water &&
      random() < DECOR_CHANCE
    ) {
      above[column] = LEVEL_CHARS.decor;
      above[column + 1] = LEVEL_CHARS.decorRight;
    }
  }

  return cells.map((row) => row.join(''));
}
