import { LEVEL_CHARS } from '@/game/chars';
import type { Resource } from '@/constants/resources';
import { isPlainGround } from './isGround';

export type ResourceRule = {
  type: Resource;
  /** Part of the ground cells that get it, 0 to 1. */
  chance: number;
  /** Cells below the first ground row where it starts to appear. */
  minDepth: number;
};

/** The map with resources randomly hidden in plain ground cells; `random` returns 0 to 1. */
export function hideResources(
  map: readonly string[],
  rules: readonly ResourceRule[],
  random: () => number,
) {
  const surfaceRow = map.findIndex((row) => Array.from(row).some(isPlainGround));

  return map.map((row, rowIndex) =>
    Array.from(row, (char) => {
      if (!isPlainGround(char)) return char;

      let roll = random();

      for (const { type, chance, minDepth } of rules) {
        if (!LEVEL_CHARS[type] || rowIndex - surfaceRow < minDepth) continue;
        if (roll < chance) return LEVEL_CHARS[type];

        roll -= chance;
      }

      return char;
    }).join(''),
  );
}
