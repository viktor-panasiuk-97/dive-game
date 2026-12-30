import { INTRO_LEVEL, LEVEL_IDS, LEVELS } from '@/constants/levels';
import type { Resource } from '@/constants/resources';
import { getResourceDepth } from './getResourceDepth';

/** The level where the resource lies closest to the surface and its depth (m) there. */
export function getShallowestFind(resource: Resource) {
  const finds = LEVEL_IDS.filter((levelId) => levelId !== INTRO_LEVEL).flatMap((levelId) => {
    const { map, resources } = LEVELS[levelId];
    const rule = resources[resource];

    return rule ? [{ levelId, depth: getResourceDepth(map, rule.minDepth) }] : [];
  });

  return finds.reduce((best, find) => (find.depth < best.depth ? find : best));
}
