import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { AIR_CAPACITY, type GameEntities, MAX_DIVE_DEPTH } from '@/game/entities';
import { getDepth } from '@/utils/getDepth';
import { isUsingAir } from '@/utils/isUsingAir';

const DIVE_DURATION = 240; // s on a full tank
const AIR_RATE = AIR_CAPACITY / DIVE_DURATION; // kg / s
const OVERLOAD_AIR_FACTOR = 3;

/**
 * Uses up air while the submarine is below the water surface, away from the station, faster while
 * it's overloaded by the depth.
 */
export const AirHandler: GameSystem<GameEntities> = (entities, { time }) => {
  entities.overloaded = getDepth(entities) > MAX_DIVE_DEPTH;

  if (!isUsingAir(entities)) return entities;

  const rate = entities.overloaded ? AIR_RATE * OVERLOAD_AIR_FACTOR : AIR_RATE;
  const spent = (rate * clampFrameDelta(time.delta)) / 1000;

  entities.air = Math.max(0, entities.air - spent);

  return entities;
};
