import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { mutateApplyDamage } from './damage';
import { getDepth } from '@/utils/getDepth';
import { isUsingAir } from '@/utils/isUsingAir';

const AIR_RATE = 1000 / 160; // kg / s, 1000 kg last 160 s
const OVERLOAD_AIR_FACTOR = 3;
const SUFFOCATION_INTERVAL = 1000; // ms
const SUFFOCATION_DAMAGE = 1; // health points

/** Damages the submarine every interval without air or overloaded. Grants no immortality, so other hits still land. */
function mutateSuffocate(entities: GameEntities, delta: number) {
  entities.suffocationTime += delta;

  if (entities.suffocationTime < SUFFOCATION_INTERVAL) return;

  entities.suffocationTime = 0;
  mutateApplyDamage(entities, SUFFOCATION_DAMAGE);
  entities.suffocationCount += 1;
}

/**
 * Uses up air while the submarine is below the water surface, away from the station, faster while
 * it's overloaded by the depth. With no air left or overloaded, the submarine takes damage there.
 */
export const AirHandler: GameSystem<GameEntities> = (entities, { time }) => {
  entities.overloaded = getDepth(entities) > entities.modules.maxDepth;

  if (!isUsingAir(entities)) {
    entities.suffocationTime = 0;

    return entities;
  }

  const delta = clampFrameDelta(time.delta);
  const rate = entities.overloaded ? AIR_RATE * OVERLOAD_AIR_FACTOR : AIR_RATE;

  entities.air = Math.max(0, entities.air - (rate * delta) / 1000);

  if (entities.air > 0 && !entities.overloaded) entities.suffocationTime = 0;
  else mutateSuffocate(entities, delta);

  return entities;
};
