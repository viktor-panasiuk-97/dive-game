import { createMoverHandler } from '@engine/blocks/moverBlock';
import { mutateMoveInGrid } from '@engine/collections/gridIndex';
import type { GameSystem } from '@engine/loop/types';
import { clamp } from '@engine/math/clamp';

import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { mutateFillFishInArea } from '@/game/fishGrid';

type Fish = GameEntities['fish'][number];

const nearby: Fish[] = [];

const swimNearby = createMoverHandler<GameEntities, Fish>({
  getItems: () => nearby,
  tick: ({ fishGrid }, fish, { delta }) => {
    fish.x += fish.side * fish.speed * delta;

    if (fish.x >= fish.to) fish.side = -1;
    else if (fish.x <= fish.from) fish.side = 1;

    fish.x = clamp(fish.x, fish.from, fish.to);
    mutateMoveInGrid(fishGrid, fish, Math.floor(fish.x / CELL_SIZE), fish.row);
  },
});

/** Swims the fish near the view along their patrols, turning them around at the ends. */
export const FishHandler: GameSystem<GameEntities> = (entities, args) => {
  nearby.length = 0;
  if (args.range) mutateFillFishInArea(nearby, entities.fishGrid, args.range);

  return swimNearby(entities, args);
};
