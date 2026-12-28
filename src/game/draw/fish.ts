import { loopFrame } from '@engine/animation/spriteFrame';

import { FISH, FISH_KINDS, FISH_SIZES } from '@/constants/fish';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { mutateFillFishInArea } from '@/game/fishGrid';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { createSheet } from './sheet';
import type { WorldObject } from './worldObject';

const FRAME_WIDTH = 300; // sheet px
const FRAME_HEIGHT = 200; // sheet px
const FRAMES = 6;
const SWIM_DURATION = 700; // ms
const MAX_WIDTH = Math.max(...FISH_KINDS.map((kind) => FISH[kind].width)) * Math.max(...FISH_SIZES); // world px

const FISH_SHEET = createSheet(SPRITE_SOURCES.objectsFishSheet, {
  frameWidth: FRAME_WIDTH,
  frameHeight: FRAME_HEIGHT,
  columns: FRAMES,
  rows: FISH_KINDS.length,
  drawWidth: MAX_WIDTH,
});

/** The fish in view, facing the way they swim. */
export const FISH_OBJECT: WorldObject = {
  getSheets: () => [FISH_SHEET],
  createDrawer: (drawSprite) => {
    const inView: GameEntities['fish'] = [];
    const area = { left: 0, right: 0, bottom: 0, top: 0 };

    return (canvas, { fishGrid }, now, view) => {
      const frame = loopFrame(now, FRAMES, SWIM_DURATION);

      // A fish is listed by its center, but is wider than a cell.
      area.left = view.left - MAX_WIDTH / 2;
      area.right = view.right + MAX_WIDTH / 2;
      area.bottom = view.bottom;
      area.top = view.top;
      mutateFillFishInArea(inView, fishGrid, area);

      for (const { kind, x, level, size, side } of inView) {
        const { row } = FISH[kind];
        const width = FISH[kind].width * size;
        const height = (width * FRAME_HEIGHT) / FRAME_WIDTH;
        const y = (level + 0.5) * CELL_SIZE;

        canvas.save();
        canvas.translate(x, -y);
        canvas.scale(side, 1);
        drawSprite(canvas, FISH_SHEET, frame, row, -width / 2, -height / 2, width, height);
        canvas.restore();
      }
    };
  },
};
