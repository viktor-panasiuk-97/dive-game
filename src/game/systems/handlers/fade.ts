import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { FADE_DURATION, type GameEntities } from '@/game/entities';

/** Ages the fades of the cell sprites and the heaps and drops the finished ones. */
export const FadeHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { cellFades, heaps, takenHeaps, shownSprites } = entities;
  const delta = clampFrameDelta(time.delta);

  for (let index = cellFades.length - 1; index >= 0; index--) {
    const fade = cellFades[index];

    fade.elapsed += delta;

    if (fade.elapsed < FADE_DURATION) continue;

    cellFades.splice(index, 1);

    // The tile layer leaves the sprite out until it has appeared.
    if (fade.isAppearing) shownSprites.push(fade);
  }

  for (let index = 0; index < heaps.length; index++) {
    if (heaps[index].elapsed < FADE_DURATION) heaps[index].elapsed += delta;
  }

  for (let index = takenHeaps.length - 1; index >= 0; index--) {
    takenHeaps[index].elapsed += delta;

    if (takenHeaps[index].elapsed >= FADE_DURATION) takenHeaps.splice(index, 1);
  }

  return entities;
};
