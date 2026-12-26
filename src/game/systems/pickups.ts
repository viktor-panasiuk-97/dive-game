import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';

export const PICKUP_POPUP_DURATION = 1200; // ms

/** Ages the taken resources and drops the ones whose popup is over. */
export const PickupHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const delta = clampFrameDelta(time.delta);

  for (const pickup of entities.pickups) pickup.elapsed += delta;

  if (entities.pickups.some(({ elapsed }) => elapsed >= PICKUP_POPUP_DURATION)) {
    entities.pickups = entities.pickups.filter(({ elapsed }) => elapsed < PICKUP_POPUP_DURATION);
  }

  return entities;
};
