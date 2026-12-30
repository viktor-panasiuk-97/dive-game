import type { LevelConfig } from '@/constants/levels';
import { RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import { LEVEL_CHARS } from '@/game/chars';
import { hideResources } from './hideResources';
import { placeInGround } from './placeInGround';
import { placeRocks } from './placeRocks';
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
  const fueled = placeInGround(
    hideResources(terrain, rules, random),
    { char: LEVEL_CHARS.gasoline, chance: finds.gasoline },
    random,
  );
  const rocky = placeRocks(fueled, finds.rock, random);

  const chested = placeInGround(
    rocky,
    { char: LEVEL_CHARS.chest, chance: finds.chest, underSurface: true },
    random,
  );

  return {
    terrain,
    map: placeInGround(chested, { char: LEVEL_CHARS.oilSource, chance: finds.oil ?? 0 }, random),
  };
}
