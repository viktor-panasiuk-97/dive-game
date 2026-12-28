import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { HEAPS } from '@/game/systems/staticItems/heaps';
import { NEARBY_MINES, TOUCHED_MINES } from '@/game/systems/staticItems/mines';
import { getSubmarineBox } from '@/utils/getSubmarineBox';

const STATIC_ITEMS = [TOUCHED_MINES, NEARBY_MINES, HEAPS];
const bounds = { left: 0, right: 0, bottom: 0, top: 0 };

/** Runs everything lying still in the world that reacts to the submarine. */
export const StaticItemsHandler: GameSystem<GameEntities> = (entities, { time, slot }) => {
  const { submarine } = entities;
  // A slotted delta already sums two clamped frames.
  const delta = slot ? time.delta : clampFrameDelta(time.delta);
  const box = getSubmarineBox(submarine.pitch);
  bounds.left = submarine.x + box.x;
  bounds.right = bounds.left + box.width;
  bounds.bottom = submarine.y + box.y;
  bounds.top = bounds.bottom + box.height;

  for (let type = 0; type < STATIC_ITEMS.length; type++) {
    const { tick, getItems, isColliding, onCollide, after } = STATIC_ITEMS[type];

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
