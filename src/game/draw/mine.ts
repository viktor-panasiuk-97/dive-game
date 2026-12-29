import { LEVEL_CHARS } from '@/game/chars';
import { toCharCodes } from '@/game/charsInView';
import { CELL_SIZE } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { isMine } from '@/utils/isMine';
import { createSheet } from './sheet';
import type { WorldObject } from './worldObject';

const FRAME_SIZE = 300; // sheet px
const FRAMES = 7;
const SHEET_SIZE = CELL_SIZE * 1.4; // world px, the explosion frames are drawn this big
const SIZE = (SHEET_SIZE * 2) / 3; // world px
const BOB_HEIGHT = 10; // world px
const BOB_PERIOD = 2400; // ms
const BOB_PHASE_STEP = 0.9; // rad per column
const FADE_PERIOD = 500; // ms
const MIN_ALPHA = 0.2;

/** The intact mine, then the frames of its explosion. */
export const MINE_SHEET = createSheet(SPRITE_SOURCES.objectsMine7x300, {
  frameWidth: FRAME_SIZE,
  columns: FRAMES,
  drawWidth: SHEET_SIZE,
});

/**
 * The mines floating in water in view, bobbing on the waves. Armed mines fade in and out; the hidden
 * ground ones smoothly appear first.
 */
export const MINE_OBJECT: WorldObject = {
  getSheets: () => [MINE_SHEET],
  chars: toCharCodes(LEVEL_CHARS.mine),
  isActive: ({ armedMines }) => armedMines.length > 0,
  createDrawer:
    (drawSprite) =>
    (canvas, { map, armedMines }, now, view) => {
      const firstColumn = Math.max(0, Math.floor(view.left / CELL_SIZE) - 1);
      const lastColumn = Math.min(map[0].length, Math.ceil(view.right / CELL_SIZE) + 1);
      const firstLevel = Math.max(0, Math.floor(view.bottom / CELL_SIZE) - 1);
      const lastLevel = Math.min(map.length, Math.ceil(view.top / CELL_SIZE) + 1);

      for (let level = firstLevel; level < lastLevel; level++) {
        for (let column = firstColumn; column < lastColumn; column++) {
          const char = map[map.length - 1 - level][column];

          if (!isMine(char)) continue;

          let armed = null;

          for (let index = 0; index < armedMines.length && !armed; index++) {
            const mine = armedMines[index];

            if (mine.column === column && mine.level === level) armed = mine;
          }

          const isFloating = char === LEVEL_CHARS.mine;

          if (!isFloating && !armed) continue;

          const phase = (now / BOB_PERIOD) * Math.PI * 2 + column * BOB_PHASE_STEP + level;
          const bob = isFloating ? Math.sin(phase) * BOB_HEIGHT : 0;
          let opacity = 1;

          if (armed) {
            const periods = armed.elapsed / FADE_PERIOD;
            const isAppearing = !isFloating && periods < 1;

            opacity = isAppearing
              ? (1 - Math.cos(periods * Math.PI)) / 2
              : MIN_ALPHA + ((1 - MIN_ALPHA) * (1 + Math.cos(periods * Math.PI * 2))) / 2;
          }

          drawSprite(
            canvas,
            MINE_SHEET,
            0,
            0,
            (column + 0.5) * CELL_SIZE - SIZE / 2,
            -(level + 0.5) * CELL_SIZE - SIZE / 2 + bob,
            SIZE,
            SIZE,
            opacity,
          );
        }
      }
    },
};
