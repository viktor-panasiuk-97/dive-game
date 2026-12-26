import type { SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';

import { RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import { CELL_SIZE, type GameEntities, HEAP_SIZE } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';

const FRAME_SIZE = 200; // sheet px
const ART_WIDTH = 172; // sheet px
const ART_BOTTOM = 163; // sheet px from the top
const SCALE = HEAP_SIZE.width / ART_WIDTH; // world px per sheet px
const SIZE = FRAME_SIZE * SCALE; // world px

const createHeapSheet = (sprite: keyof typeof SPRITE_SOURCES): WorldSheet => ({
  ...SPRITE_SOURCES[sprite],
  width: FRAME_SIZE * RESOURCE_NAMES.filter((name) => RESOURCES[name].heapSprite === sprite).length,
  height: FRAME_SIZE,
  cellWidth: FRAME_SIZE,
  cellHeight: FRAME_SIZE,
  maxScale: SCALE,
});

const SHEETS = new Map(
  [...new Set(RESOURCE_NAMES.map((name) => RESOURCES[name].heapSprite))].map((sprite) => [
    sprite,
    createHeapSheet(sprite),
  ]),
);

export const HEAP_SHEETS: WorldSheet[] = [...SHEETS.values()];

/** Draws the fallen resource heaps, in world coordinates. */
export function createHeapDrawer({ images, paint }: WorldDrawerResources) {
  return (canvas: SkCanvas, { heaps }: GameEntities) => {
    for (const { column, y, resource } of heaps) {
      const { heapSprite, heapColumn } = RESOURCES[resource];
      const sprite = images.get(SHEETS.get(heapSprite)!.source);

      if (!sprite) continue;

      const width = FRAME_SIZE * sprite.scaleX;

      canvas.drawImageRect(
        sprite.image,
        { x: heapColumn * width, y: 0, width, height: FRAME_SIZE * sprite.scaleY },
        {
          x: (column + 0.5) * CELL_SIZE - SIZE / 2,
          y: -y - ART_BOTTOM * SCALE,
          width: SIZE,
          height: SIZE,
        },
        paint,
      );
    }
  };
}
