import { RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import { CELL_SIZE, HEAP_SIZE } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { createSheet } from './sheet';
import type { WorldObject } from './worldObject';

const FRAME_SIZE = 200; // sheet px
const ART_WIDTH = 172; // sheet px
const ART_BOTTOM = 163; // sheet px from the top
const SCALE = HEAP_SIZE.width / ART_WIDTH; // world px per sheet px
const SIZE = FRAME_SIZE * SCALE; // world px

const createHeapSheet = (sprite: keyof typeof SPRITE_SOURCES) =>
  createSheet(SPRITE_SOURCES[sprite], {
    frameWidth: FRAME_SIZE,
    columns: RESOURCE_NAMES.filter((name) => RESOURCES[name].heapSprite === sprite).length,
    drawWidth: SIZE,
  });

const SHEETS = new Map(
  [...new Set(RESOURCE_NAMES.map((name) => RESOURCES[name].heapSprite))].map((sprite) => [
    sprite,
    createHeapSheet(sprite),
  ]),
);

/** The fallen resource heaps. */
export const HEAP_OBJECT: WorldObject = {
  getSheets: () => [...SHEETS.values()],
  createDrawer:
    (drawSprite) =>
    (canvas, { heaps }) => {
      for (const { column, y, resource } of heaps) {
        const { heapSprite, heapColumn } = RESOURCES[resource];

        drawSprite(
          canvas,
          SHEETS.get(heapSprite)!,
          heapColumn,
          0,
          (column + 0.5) * CELL_SIZE - SIZE / 2,
          -y - ART_BOTTOM * SCALE,
          SIZE,
          SIZE,
        );
      }
    },
};
