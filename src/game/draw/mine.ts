import type { SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { isMine } from '@/utils/isMine';

const FRAME_SIZE = 300; // sheet px
const FRAMES = 7;
const SHEET_SIZE = CELL_SIZE * 1.4; // world px, the explosion frames are drawn this big
const SIZE = (SHEET_SIZE * 2) / 3; // world px
const BOB_HEIGHT = 10; // world px
const BOB_PERIOD = 2400; // ms
const BOB_PHASE_STEP = 0.9; // rad per column
const FADE_PERIOD = 500; // ms
const MIN_ALPHA = 0.2;

type View = { left: number; right: number; bottom: number; top: number };

/** The intact mine, then the frames of its explosion. */
export const MINE_SHEET: WorldSheet = {
  ...SPRITE_SOURCES.objectsMine7x300,
  width: FRAME_SIZE * FRAMES,
  height: FRAME_SIZE,
  cellWidth: FRAME_SIZE,
  cellHeight: FRAME_SIZE,
  maxScale: SHEET_SIZE / FRAME_SIZE,
};

/**
 * Draws the mines floating in water in view, bobbing on the waves, in world coordinates. Armed
 * mines fade in and out, the hidden ground ones included.
 */
export function createMineDrawer({ images, paint }: WorldDrawerResources) {
  return (canvas: SkCanvas, now: number, view: View, { map, armedMines }: GameEntities) => {
    const sprite = images.get(MINE_SHEET.source);

    if (!sprite) return;

    const source = {
      x: 0,
      y: 0,
      width: FRAME_SIZE * sprite.scaleX,
      height: FRAME_SIZE * sprite.scaleY,
    };
    const firstColumn = Math.max(0, Math.floor(view.left / CELL_SIZE) - 1);
    const lastColumn = Math.min(map[0].length, Math.ceil(view.right / CELL_SIZE) + 1);
    const firstLevel = Math.max(0, Math.floor(view.bottom / CELL_SIZE) - 1);
    const lastLevel = Math.min(map.length, Math.ceil(view.top / CELL_SIZE) + 1);

    for (let level = firstLevel; level < lastLevel; level++) {
      for (let column = firstColumn; column < lastColumn; column++) {
        const char = map[map.length - 1 - level][column];

        if (!isMine(char)) continue;

        const armed = armedMines.find((mine) => mine.column === column && mine.level === level);
        const isFloating = char === LEVEL_CHARS.mine;

        if (!isFloating && !armed) continue;

        const phase = (now / BOB_PERIOD) * Math.PI * 2 + column * BOB_PHASE_STEP + level;
        const bob = isFloating ? Math.sin(phase) * BOB_HEIGHT : 0;
        const pulse = armed ? (1 + Math.cos((armed.elapsed / FADE_PERIOD) * Math.PI * 2)) / 2 : 1;

        paint.setAlphaf(MIN_ALPHA + (1 - MIN_ALPHA) * pulse);

        canvas.drawImageRect(
          sprite.image,
          source,
          {
            x: (column + 0.5) * CELL_SIZE - SIZE / 2,
            y: -(level + 0.5) * CELL_SIZE - SIZE / 2 + bob,
            width: SIZE,
            height: SIZE,
          },
          paint,
        );
        paint.setAlphaf(1);
      }
    }
  };
}
