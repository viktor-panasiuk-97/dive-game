import { createMoverHandler } from '@engine/blocks/moverBlock';

import type { GameEntities } from '@/game/entities';
import type { Explosion } from '@/game/entityTypes';

export const EXPLOSION_DURATION = 450; // ms

/** Plays the explosions and drops the finished ones. */
export const ExplosionHandler = createMoverHandler<GameEntities, Explosion>({
  getItems: (entities) => entities.explosions,
  tick: (_entities, explosion, { delta }) => {
    explosion.elapsed += delta;

    return explosion.elapsed < EXPLOSION_DURATION;
  },
});
