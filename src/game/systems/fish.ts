import { createMoverHandler } from '@engine/blocks/moverBlock';
import { clamp } from '@engine/math/clamp';

import type { GameEntities } from '@/game/entities';

/** Swims the fish along their patrols, turning them around at the ends. */
export const FishHandler = createMoverHandler<GameEntities, GameEntities['fish'][number]>({
  getItems: (entities) => entities.fish,
  tick: (_entities, fish, { delta }) => {
    fish.x += fish.side * fish.speed * delta;

    if (fish.x >= fish.to) fish.side = -1;
    else if (fish.x <= fish.from) fish.side = 1;

    fish.x = clamp(fish.x, fish.from, fish.to);
  },
});
