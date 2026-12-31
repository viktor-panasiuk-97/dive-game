import { createMoverHandler } from '@engine/blocks/moverBlock';

import { DYNAMITE_FUSE_DURATION, type GameEntities } from '@/game/entities';
import type { TimedCell } from '@/game/entityTypes';
import { mutateExplode } from '@/game/systems/explode';

/** Burns the fuses of the placed dynamite and blows up the finished ones. */
export const DynamiteHandler = createMoverHandler<GameEntities, TimedCell>({
  getItems: (entities) => entities.dynamites,
  tick: (entities, dynamite, { delta }) => {
    dynamite.elapsed += delta;

    if (dynamite.elapsed < DYNAMITE_FUSE_DURATION) return true;

    mutateExplode(entities, dynamite.column, dynamite.level);

    return false;
  },
});
