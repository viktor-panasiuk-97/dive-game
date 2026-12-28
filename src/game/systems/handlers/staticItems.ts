import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { HEAPS } from '@/game/systems/staticItems/heaps';
import { NEARBY_MINES, TOUCHED_MINES } from '@/game/systems/staticItems/mines';
import { getSubmarineBox } from '@/utils/getSubmarineBox';

const STATIC_ITEMS = [TOUCHED_MINES, NEARBY_MINES, HEAPS];

/** Runs everything lying still in the world that reacts to the submarine. */
export const StaticItemsHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { submarine } = entities;
  const delta = clampFrameDelta(time.delta);
  const box = getSubmarineBox(submarine.pitch);
  const left = submarine.x + box.x;
  const bottom = submarine.y + box.y;
  const bounds = { left, right: left + box.width, bottom, top: bottom + box.height };

  for (const { tick, getItems, isColliding, onCollide, after } of STATIC_ITEMS) {
    tick?.(entities, delta);

    const items = getItems(entities, bounds);

    // From the end, so a collided item can remove itself.
    for (let index = items.length - 1; index >= 0; index--) {
      const item = items[index];

      if (isColliding(entities, bounds, item)) onCollide(entities, item);
    }

    after?.(entities);
  }

  return entities;
};
