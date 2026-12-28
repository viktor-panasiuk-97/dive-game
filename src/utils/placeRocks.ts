import { LEVEL_CHARS } from '@/game/chars';
import { isPlainGround } from './isGround';

const GROUP_CHANCE = 0.6; // part of the rock spots that take more than one cell
const GROUP_MAX_CELLS = 5;
const SHOWN_PART = 0.7;

/** Ways a line of rocks goes, as row and column steps. */
const LINE_STEPS = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
] as const;

/** Ways a cluster of rocks grows, as row and column steps. */
const CLUSTER_STEPS = [
  [0, 1],
  [0, -1],
  [1, 0],
  [-1, 0],
] as const;

const pick = <T>(items: readonly T[], random: () => number) =>
  items[Math.floor(random() * items.length)];

/**
 * The map with rocks in `chance` of the plain ground cells under the top ground row, alone, in
 * lines or in clusters, most of them showing; `random` returns 0 to 1.
 */
export function placeRocks(map: readonly string[], chance: number, random: () => number) {
  const cells = map.map((row) => Array.from(row));
  const surfaceRow = cells.findIndex((row) => row.some(isPlainGround));
  const spots = cells.flatMap((row, rowIndex) =>
    row.flatMap((char, column) =>
      rowIndex > surfaceRow && isPlainGround(char) ? [{ row: rowIndex, column }] : [],
    ),
  );
  let left = Math.round(spots.length * chance);

  while (left > 0 && spots.length > 0) {
    let { row, column } = spots.splice(Math.floor(random() * spots.length), 1)[0];

    if (!isPlainGround(cells[row][column])) continue;

    const size = random() < GROUP_CHANCE ? 2 + Math.floor(random() * (GROUP_MAX_CELLS - 1)) : 1;
    const lineStep = random() < 0.5 ? pick(LINE_STEPS, random) : null;

    for (let count = Math.min(size, left); count > 0; count--) {
      const target = row > surfaceRow ? cells[row]?.[column] : undefined;

      if (target && isPlainGround(target)) {
        cells[row][column] = random() < SHOWN_PART ? LEVEL_CHARS.shownRock : LEVEL_CHARS.rock;
        left--;
      }

      const [rowStep, columnStep] = lineStep ?? pick(CLUSTER_STEPS, random);
      row += rowStep;
      column += columnStep;
    }
  }

  return cells.map((row) => row.join(''));
}
