import { LEVELS, type LevelId } from '@/constants/levels';
import { RESOURCE_NAMES } from '@/constants/resources';

export type Rarity = 'popular' | 'rare' | 'veryRare';

const POPULAR_CHANCE = 0.04; // part of the soil cells
const RARE_CHANCE = 0.01; // part of the soil cells

// A chance of 0 means the resource is placed in the map by hand, so it is easy to find.
const getRarity = (chance: number): Rarity => {
  if (chance === 0 || chance >= POPULAR_CHANCE) return 'popular';

  return chance >= RARE_CHANCE ? 'rare' : 'veryRare';
};

/**
 * Resources that can be found in the level, grouped by their chance there, from the most popular
 * group; empty groups are left out, and each group keeps the order of the resource list.
 */
export const getLevelResources = (levelId: LevelId) =>
  (['popular', 'rare', 'veryRare'] as const)
    .map((rarity) => ({
      rarity,
      resources: RESOURCE_NAMES.filter((resource) => {
        const rule = LEVELS[levelId].resources[resource];

        return rule && getRarity(rule.chance) === rarity;
      }),
    }))
    .filter((group) => group.resources.length > 0);
