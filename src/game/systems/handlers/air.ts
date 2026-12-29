import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { getDepth } from '@/utils/getDepth';
import { isUsingAir } from '@/utils/isUsingAir';

const AIR_RATE = 1000 / 160; // kg / s, 1000 kg last 160 s
const OVERLOAD_AIR_FACTOR = 3;

/**
 * Uses up air while the submarine is below the water surface, away from the station, faster while
 * it's overloaded by the depth.
 */
export const AirHandler: GameSystem<GameEntities> = (entities, { time }) => {
  entities.overloaded = getDepth(entities) > entities.modules.maxDepth;

  if (!isUsingAir(entities)) return entities;

  const rate = entities.overloaded ? AIR_RATE * OVERLOAD_AIR_FACTOR : AIR_RATE;
  const spent = (rate * clampFrameDelta(time.delta)) / 1000;

  entities.air = Math.max(0, entities.air - spent);

  return entities;
};
