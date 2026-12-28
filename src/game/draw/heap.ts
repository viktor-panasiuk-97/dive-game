import { RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import { CELL_SIZE, type GameEntities, HEAP_SIZE } from '@/game/entities';
import { mutateFillHeapsInArea } from '@/game/heapGrid';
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

/** The fallen resource heaps in view. */
export const HEAP_OBJECT: WorldObject = {
  getSheets: () => [...SHEETS.values()],
  createDrawer: (drawSprite) => {
    const inView: GameEntities['heaps'] = [];
    const area = { left: 0, right: 0, bottom: 0, top: 0 };

    return (canvas, { heapGrid }, _now, view) => {
      // A heap is listed by its bottom cell, but its art reaches past it.
      area.left = view.left;
      area.right = view.right;
      area.bottom = view.bottom - SIZE;
      area.top = view.top + SIZE;
      mutateFillHeapsInArea(inView, heapGrid, area);

      for (const { column, y, resource } of inView) {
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
    };
  },
};
