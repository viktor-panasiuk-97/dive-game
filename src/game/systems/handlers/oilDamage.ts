import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { mutateApplyDamage } from './damage';
import { isInOil } from '@/utils/isInOil';

const TICK_DURATION = 1000; // ms
const TICK_DAMAGE = 1; // health points

/** Damages the submarine every second the submarine is in oil. Grants no immortality, so other hits still land. */
export const OilDamageHandler: GameSystem<GameEntities> = (entities, { time }) => {
  if (!isInOil(entities)) {
    entities.oilTime = 0;

    return entities;
  }

  entities.oilTime += clampFrameDelta(time.delta);

  if (entities.oilTime < TICK_DURATION) return entities;

  entities.oilTime = 0;
  mutateApplyDamage(entities, TICK_DAMAGE);
  entities.suffocationCount += 1;

  return entities;
};
