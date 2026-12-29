import type { SkCanvas } from '@shopify/react-native-skia';

import { type Resource, RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import { FADE_DURATION, HEAP_SIZE } from '@/game/entities';
import type { Heap } from '@/game/entityTypes';
import { mutateFillInArea } from '@/game/gridArea';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { getCellCenter } from '@/utils/getCellCenter';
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

/** The fallen resource heaps in view, fading in, and the taken ones fading out. */
export const HEAP_OBJECT: WorldObject = {
  getSheets: () => [...SHEETS.values()],
  isActive: ({ heaps, takenHeaps }) => heaps.length > 0 || takenHeaps.length > 0,
  createDrawer: (drawSprite) => {
    const inView: Heap[] = [];
    const area = { left: 0, right: 0, bottom: 0, top: 0 };

    const drawHeap = (
      canvas: SkCanvas,
      column: number,
      y: number,
      resource: Resource,
      opacity: number,
    ) => {
      const { heapSprite, heapColumn } = RESOURCES[resource];

      drawSprite(
        canvas,
        SHEETS.get(heapSprite)!,
        heapColumn,
        0,
        getCellCenter(column) - SIZE / 2,
        -y - ART_BOTTOM * SCALE,
        SIZE,
        SIZE,
        opacity,
      );
    };

    return (canvas, { heapGrid, takenHeaps }, _now, view) => {
      // A heap is listed by its bottom cell, but its art reaches past it.
      area.left = view.left;
      area.right = view.right;
      area.bottom = view.bottom - SIZE;
      area.top = view.top + SIZE;
      mutateFillInArea(inView, heapGrid, area);

      for (let index = 0; index < inView.length; index++) {
        const { column, y, resource, elapsed } = inView[index];

        drawHeap(canvas, column, y, resource, Math.min(elapsed / FADE_DURATION, 1));
      }

      for (let index = 0; index < takenHeaps.length; index++) {
        const { column, y, resource, elapsed } = takenHeaps[index];

        drawHeap(canvas, column, y, resource, Math.max(1 - elapsed / FADE_DURATION, 0));
      }
    };
  },
};
