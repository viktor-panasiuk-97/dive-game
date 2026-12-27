import type { LevelConfig } from '@/constants/levels';
import { RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import { LEVEL_CHARS } from '@/game/chars';
import { hideResources } from './hideResources';
import { placeInGround } from './placeInGround';
import { shapeTerrain } from './shapeTerrain';

/**
 * A new map of the level with random terrain, resources and finds, and the bare `terrain` its
 * ground types are read from; `random` returns 0 to 1.
 */
export function createLevelMap(
  { map, resources, finds }: Pick<LevelConfig, 'map' | 'resources' | 'finds'>,
  random: () => number,
) {
  const terrain = shapeTerrain(map, random);
  const rules = RESOURCE_NAMES.flatMap((type) => {
    const rule = resources[type];

    return rule ? [{ type, ...rule, price: RESOURCES[type].price }] : [];
  });
  const groundFinds = [
    { char: LEVEL_CHARS.gasoline, chance: finds.gasoline },
    { char: LEVEL_CHARS.rock, chance: finds.rock, underSurface: true },
    { char: LEVEL_CHARS.chest, chance: finds.chest, underSurface: true },
  ];

  return {
    terrain,
    map: groundFinds.reduce(
      (cells, find) => placeInGround(cells, find, random),
      hideResources(terrain, rules, random),
    ),
  };
}
