import type { SpriteSheet } from '@engine/ui/Sprite/Sprite';

import { type Resource, RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import { SPRITE_SOURCES } from '@/game/spriteSources';

const FRAME_SIZE = 200; // sheet px

/** UI sheet holding the heap icon of the resource. */
export const getResourceSheet = (resource: Resource): SpriteSheet => {
  const { heapSprite } = RESOURCES[resource];
  const columns = RESOURCE_NAMES.filter((name) => RESOURCES[name].heapSprite === heapSprite).length;

  return {
    source: SPRITE_SOURCES[heapSprite].source,
    width: FRAME_SIZE * columns,
    height: FRAME_SIZE,
    cellWidth: FRAME_SIZE,
  };
};
