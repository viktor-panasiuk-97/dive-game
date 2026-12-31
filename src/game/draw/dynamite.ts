import { CELL_SIZE, DYNAMITE_FUSE_DURATION } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { getCellCenter } from '@/utils/getCellCenter';
import { createSheet } from './sheet';
import type { WorldObject } from './worldObject';

const FRAME_SIZE = 150; // sheet px
const FRAMES = 4;
const SIZE = CELL_SIZE * 0.45; // world px
const BOB_HEIGHT = 6; // world px
const BOB_PERIOD = 1600; // ms

const DYNAMITE_SHEET = createSheet(SPRITE_SOURCES.objectsDynamite4x150, {
  frameWidth: FRAME_SIZE,
  columns: FRAMES,
  drawWidth: SIZE,
});

/** The placed dynamite, its fuse burning down until the blast, sliding up and down. */
export const DYNAMITE_OBJECT: WorldObject = {
  // The count only goes down during a dive, so a boat without dynamite never needs the sheet.
  getSheets: ({ boat, dynamites }) =>
    boat.items.dynamite || dynamites.length > 0 ? [DYNAMITE_SHEET] : [],
  isActive: ({ dynamites }) => dynamites.length > 0,
  createDrawer:
    (drawSprite) =>
    (canvas, { dynamites }, now) => {
      const bob = Math.sin((now / BOB_PERIOD) * Math.PI * 2) * BOB_HEIGHT;

      for (const { column, level, elapsed } of dynamites) {
        const frame = Math.min(Math.floor((elapsed / DYNAMITE_FUSE_DURATION) * FRAMES), FRAMES - 1);

        drawSprite(
          canvas,
          DYNAMITE_SHEET,
          frame,
          0,
          getCellCenter(column) - SIZE / 2,
          -getCellCenter(level) - SIZE / 2 + bob,
          SIZE,
          SIZE,
        );
      }
    },
};
