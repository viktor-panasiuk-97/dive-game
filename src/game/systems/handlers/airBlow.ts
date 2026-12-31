import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { isOnBottom } from '@/utils/isOnBottom';

/** Runs out the push of the released air and counts the time without gasoline and stranded. */
export const AirBlowHandler: GameSystem<GameEntities> = (entities, { time }) => {
  if (entities.gasoline > 0) {
    entities.airBlowTime = 0;
    entities.emptyTankTime = 0;
    entities.strandedTime = 0;

    return entities;
  }

  const delta = clampFrameDelta(time.delta);

  entities.airBlowTime = Math.max(0, entities.airBlowTime - delta);
  entities.emptyTankTime = entities.airBlowTime > 0 ? 0 : entities.emptyTankTime + delta;

  if (isOnBottom(entities)) entities.strandedTime += delta;

  return entities;
};
