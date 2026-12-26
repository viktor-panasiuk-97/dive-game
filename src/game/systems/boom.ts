import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';

export const BOOM_DURATION = 450; // ms

/** Plays the resource explosions and drops the finished ones. */
export const BoomHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { booms } = entities;
  const delta = clampFrameDelta(time.delta);

  for (let index = booms.length - 1; index >= 0; index--) {
    booms[index].elapsed += delta;

    if (booms[index].elapsed >= BOOM_DURATION) booms.splice(index, 1);
  }

  return entities;
};
