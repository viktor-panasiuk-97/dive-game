import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { isUsingAir } from '@/utils/isUsingAir';

const TICK_DURATION = 1000; // ms
const TICK_DAMAGE = 1; // health points

/**
 * Takes health every second the submarine needs air and has none, or is overloaded. Grants no
 * immortality, so other hits still land.
 */
export const SuffocationHandler: GameSystem<GameEntities> = (entities, { time }) => {
  if ((entities.air > 0 && !entities.overloaded) || !isUsingAir(entities)) {
    entities.suffocationTime = 0;

    return entities;
  }

  entities.suffocationTime += clampFrameDelta(time.delta);

  if (entities.suffocationTime < TICK_DURATION) return entities;

  entities.suffocationTime = 0;

  entities.health = Math.max(0, entities.health - TICK_DAMAGE);
  entities.suffocationCount += 1;

  return entities;
};
