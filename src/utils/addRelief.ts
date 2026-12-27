import { FISH, FISH_KINDS } from '@/constants/fish';
import { LEVEL_CHARS } from '@/game/chars';
import { isPlainGround } from './isGround';

const HILL_SPACING = 8; // columns between the random heights
export const MAX_HILL = 3; // cells above the flat seabed
const MAX_VALLEY = 2; // cells below it
const FISH_REACH = 15; // columns to each side a fish may patrol

const FISH_CHARS: ReadonlySet<string> = new Set(FISH_KINDS.map((kind) => FISH[kind].char));

/**
 * The map with hills and valleys on the seabed, plants moved along with it; hills stay below the
 * nearby fish. `random` returns 0 to 1.
 */
export function addRelief(map: readonly string[], random: () => number) {
  const cells = map.map((row) => Array.from(row));
  const surfaceRow = map.findIndex((row) => Array.from(row).some(isPlainGround));
  const columns = cells[0].length;
  const points = Array.from(
    { length: Math.ceil(columns / HILL_SPACING) + 1 },
    () => Math.floor(random() * (MAX_HILL + MAX_VALLEY + 1)) - MAX_VALLEY,
  );

  const getMaxHeight = (column: number) => {
    let row = surfaceRow - 1;

    while (
      row >= surfaceRow - MAX_HILL &&
      !cells[row]
        .slice(Math.max(0, column - FISH_REACH), column + FISH_REACH + 1)
        .some((char) => FISH_CHARS.has(char))
    ) {
      row--;
    }

    return surfaceRow - 1 - row;
  };

  const heights = Array.from({ length: columns }, (_, column) => {
    const index = Math.floor(column / HILL_SPACING);
    const part = (column % HILL_SPACING) / HILL_SPACING;
    const height = Math.round(points[index] * (1 - part) + points[index + 1] * part);

    return Math.min(height, getMaxHeight(column));
  });

  heights.forEach((height, column) => {
    if (height === 0) return;

    const top = cells[surfaceRow][column];
    const above = cells[surfaceRow - 1][column];
    const hasPlant = above === LEVEL_CHARS.plant;

    if (hasPlant) cells[surfaceRow - 1][column] = LEVEL_CHARS.water;

    for (let row = surfaceRow - height; row < surfaceRow; row++) cells[row][column] = top;
    for (let row = surfaceRow; row < surfaceRow - height; row++) {
      cells[row][column] = LEVEL_CHARS.water;
    }

    if (hasPlant) cells[surfaceRow - 1 - height][column] = LEVEL_CHARS.plant;
  });

  return cells.map((row) => row.join(''));
}
