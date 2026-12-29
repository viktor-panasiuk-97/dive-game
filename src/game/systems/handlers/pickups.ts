import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';

export const PICKUP_POPUP_DURATION = 1200; // ms

/** Ages the oldest taken resource and drops it when its popup is over, the others wait their turn. Runs the full trunk notice down. */
export const PickupHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const delta = clampFrameDelta(time.delta);

  entities.trunkFullTime = Math.max(0, entities.trunkFullTime - delta);

  const shown = entities.pickups[0];

  if (shown) {
    shown.elapsed += delta;

    if (shown.elapsed >= PICKUP_POPUP_DURATION) entities.pickups = entities.pickups.slice(1);
  }

  return entities;
};
