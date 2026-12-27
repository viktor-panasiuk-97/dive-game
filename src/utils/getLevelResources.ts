import { LEVELS, type LevelId } from '@/constants/levels';
import { RESOURCE_NAMES } from '@/constants/resources';

/** Resources that can be found in the level, in the order of the resource list. */
export const getLevelResources = (levelId: LevelId) =>
  RESOURCE_NAMES.filter((resource) => LEVELS[levelId].resources[resource]);
