import groundTypes from '@assets/ground_types.json';
import { LEVEL_CHARS } from '@/game/chars';
import type { Resource } from '@/constants/resources';
import type { GroundType } from './getGroundTypes';
import { isPlainGround } from './isGround';

export type ResourceRule = {
  type: Resource;
  /** Part of the ground cells that get it, 0 to 1. */
  chance: number;
  /** Cells below the first ground row where it starts to appear. */
  minDepth: number;
  price: number; // credits per kg
};

const GROUND_TYPE_NAMES = Object.keys(groundTypes.types) as GroundType[];
const RARE_PRICE = 3; // credits per kg
const SURFACE_DEPTH_FACTOR = 1;
const BOTTOM_DEPTH_FACTOR = 1.25;
const MAX_TOTAL_CHANCE = 0.75;

/**
 * The map with resources randomly hidden in plain ground cells; `random` returns 0 to 1. Chances
 * grow with depth and depend on the ground type; their total is capped, keeping the proportions.
 */
export function hideResources(
  map: readonly string[],
  rules: readonly ResourceRule[],
  random: () => number,
) {
  const surfaceRow = map.findIndex((row) => Array.from(row).some(isPlainGround));

  return map.map((row, rowIndex) =>
    Array.from(row, (char) => {
      if (!isPlainGround(char)) return char;

      const depth = rowIndex - surfaceRow;
      const depthFactor =
        SURFACE_DEPTH_FACTOR +
        (BOTTOM_DEPTH_FACTOR - SURFACE_DEPTH_FACTOR) *
          (depth / Math.max(1, map.length - 1 - surfaceRow));
      const groundType = GROUND_TYPE_NAMES.find((name) => LEVEL_CHARS[name] === char) ?? 'ground';
      const { commonFactor, rareFactor } = groundTypes.types[groundType];
      const chances = rules.map(({ type, chance, minDepth, price }) =>
        !LEVEL_CHARS[type] || depth < minDepth
          ? 0
          : chance * depthFactor * (price >= RARE_PRICE ? rareFactor : commonFactor),
      );
      const total = chances.reduce((sum, chance) => sum + chance, 0);
      let roll = random() * Math.max(1, total / MAX_TOTAL_CHANCE);

      for (const [index, chance] of chances.entries()) {
        if (roll < chance) return LEVEL_CHARS[rules[index].type];

        roll -= chance;
      }

      return char;
    }).join(''),
  );
}
