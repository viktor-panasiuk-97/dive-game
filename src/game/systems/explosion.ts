import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';

export const EXPLOSION_DURATION = 450; // ms

/** Plays the explosions and drops the finished ones. */
export const ExplosionHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { explosions } = entities;
  const delta = clampFrameDelta(time.delta);

  for (let index = explosions.length - 1; index >= 0; index--) {
    explosions[index].elapsed += delta;

    if (explosions[index].elapsed >= EXPLOSION_DURATION) explosions.splice(index, 1);
  }

  return entities;
};
