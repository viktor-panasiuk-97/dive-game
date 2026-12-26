import type { SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';

import mineSheet from '@assets/images/objects/mine_7x300.webp';
import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';

const FRAME_SIZE = 300; // sheet px
const FRAMES = 7;
const SHEET_SIZE = CELL_SIZE * 1.4; // world px, the explosion frames are drawn this big
const SIZE = (SHEET_SIZE * 2) / 3; // world px
const BOB_HEIGHT = 10; // world px
const BOB_PERIOD = 2400; // ms
const BOB_PHASE_STEP = 0.9; // rad per column

type View = { left: number; right: number; bottom: number; top: number };

/** The intact mine, then the frames of its explosion. */
export const MINE_SHEET: WorldSheet = {
  source: mineSheet,
  width: FRAME_SIZE * FRAMES,
  height: FRAME_SIZE,
  cellWidth: FRAME_SIZE,
  cellHeight: FRAME_SIZE,
  maxScale: SHEET_SIZE / FRAME_SIZE,
};

/** Draws the mines floating in water in view, bobbing on the waves, in world coordinates. */
export function createMineDrawer({ images, paint }: WorldDrawerResources) {
  return (canvas: SkCanvas, now: number, view: View, { map }: GameEntities) => {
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
        if (map[map.length - 1 - level][column] !== LEVEL_CHARS.mine) continue;

        const phase = (now / BOB_PERIOD) * Math.PI * 2 + column * BOB_PHASE_STEP + level;

        canvas.drawImageRect(
          sprite.image,
          source,
          {
            x: (column + 0.5) * CELL_SIZE - SIZE / 2,
            y: -(level + 0.5) * CELL_SIZE - SIZE / 2 + Math.sin(phase) * BOB_HEIGHT,
            width: SIZE,
            height: SIZE,
          },
          paint,
        );
      }
    }
  };
}
