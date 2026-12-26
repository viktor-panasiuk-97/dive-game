import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';

/** Swims the fish along their patrols, turning them around at the ends. */
export const FishHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const delta = clampFrameDelta(time.delta);

  for (const fish of entities.fish) {
    fish.x += fish.side * fish.speed * delta;

    if (fish.x >= fish.to) fish.side = -1;
    else if (fish.x <= fish.from) fish.side = 1;

    fish.x = Math.min(fish.to, Math.max(fish.from, fish.x));
  }

  return entities;
};
