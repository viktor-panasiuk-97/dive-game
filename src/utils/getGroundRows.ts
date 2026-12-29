import { LEVEL_CHARS } from '@/game/chars';
import { isPlainGround } from './isGround';

/**
 * Ground type of every map cell as its `LEVEL_CHARS` char (rows from top to bottom). A cell of
 * another kind takes the type of the nearest ground in its row, so hidden objects look like their
 * surroundings.
 */
export function getGroundRows(map: readonly string[]) {
  return map.map((row) =>
    Array.from(row, (char, column) => {
      if (isPlainGround(char)) return char;

      for (let distance = 1; distance < row.length; distance++) {
        if (isPlainGround(row[column - distance])) return row[column - distance];
        if (isPlainGround(row[column + distance])) return row[column + distance];
      }

      return LEVEL_CHARS.ground;
    }).join(''),
  );
}
