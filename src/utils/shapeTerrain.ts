import { LEVEL_CHARS } from '@/game/chars';
import { addRelief } from './addRelief';
import { isPlainGround } from './isGround';

const PATCH_CHANCE = 0.015; // per ground cell
const PATCH_MAX_CELLS = 6;
const HOLE_CHANCE = 0.006; // per ground cell
const HOLE_MAX_CELLS = 8;

const HARDER_CHARS: Partial<Record<string, readonly string[]>> = {
  [LEVEL_CHARS.sand]: [LEVEL_CHARS.ground, LEVEL_CHARS.clay],
  [LEVEL_CHARS.ground]: [LEVEL_CHARS.clay, LEVEL_CHARS.stone],
  [LEVEL_CHARS.clay]: [LEVEL_CHARS.stone],
};

const STEPS = [
  [0, 1],
  [0, -1],
  [1, 0],
  [-1, 0],
] as const;

const pick = <T>(items: readonly T[], random: () => number) =>
  items[Math.floor(random() * items.length)];

/**
 * The map with an uneven seabed, patches of harder ground inside weaker one and water holes under
 * the top ground row; `random` returns 0 to 1.
 */
export function shapeTerrain(map: readonly string[], random: () => number) {
  const relief = addRelief(map, random);
  const cells = relief.map((row) => Array.from(row));
  const surfaceRow = relief.findIndex((row) => Array.from(row).some(isPlainGround));

  const scatter = (
    chance: number,
    maxCells: number,
    getChar: (char: string) => string | undefined,
    canReplace: (target: string, char: string) => boolean,
  ) => {
    for (let row = surfaceRow + 1; row < cells.length; row++) {
      for (let column = 0; column < cells[row].length; column++) {
        if (!isPlainGround(cells[row][column]) || random() >= chance) continue;

        const char = getChar(cells[row][column]);

        if (!char) continue;

        let cellRow = row;
        let cellColumn = column;

        for (let count = 1 + Math.floor(random() * maxCells); count > 0; count--) {
          const target = cellRow > surfaceRow ? cells[cellRow]?.[cellColumn] : undefined;

          if (target && isPlainGround(target) && canReplace(target, char)) {
            cells[cellRow][cellColumn] = char;
          }

          const [rowStep, columnStep] = pick(STEPS, random);
          cellRow += rowStep;
          cellColumn += columnStep;
        }
      }
    }
  };

  scatter(
    PATCH_CHANCE,
    PATCH_MAX_CELLS,
    (char) => {
      const harder = HARDER_CHARS[char];

      return harder && pick(harder, random);
    },
    (target, char) => !!HARDER_CHARS[target]?.includes(char),
  );
  scatter(
    HOLE_CHANCE,
    HOLE_MAX_CELLS,
    () => LEVEL_CHARS.water,
    () => true,
  );

  return cells.map((row) => row.join(''));
}
