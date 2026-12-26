import type { SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';

import coalBoom from '@assets/images/objects/resources/coal_boom_6x200.webp';
import goldBoom from '@assets/images/objects/resources/gold_boom_6x200.webp';
import silverBoom from '@assets/images/objects/resources/silver_boom_6x200.webp';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { BOOM_DURATION } from '@/game/systems/boom';
import { MINE_SHEET } from './mine';

const FRAMES = 6;
const MINE_IDLE_FRAMES = 1;
const SIZE = CELL_SIZE * 1.4; // world px

const createResourceSheet = (source: WorldSheet['source']): WorldSheet => ({
  source,
  width: 200 * FRAMES,
  height: 200,
  cellWidth: 200,
  cellHeight: 200,
  maxScale: SIZE / 200,
});

const SHEETS = {
  coal: createResourceSheet(coalBoom),
  silver: createResourceSheet(silverBoom),
  gold: createResourceSheet(goldBoom),
  mine: MINE_SHEET,
};

export const BOOM_SHEETS: WorldSheet[] = Object.values(SHEETS);

/** Draws the resource and mine explosions over their cells, in world coordinates. */
export function createBoomDrawer({ images, paint }: WorldDrawerResources) {
  return (canvas: SkCanvas, { booms }: GameEntities) => {
    for (const { column, level, kind, elapsed } of booms) {
      const sprite = images.get(SHEETS[kind].source);

      if (!sprite) continue;

      const firstFrame = kind === 'mine' ? MINE_IDLE_FRAMES : 0;
      const width = SHEETS[kind].cellWidth! * sprite.scaleX;
      const frame = Math.min(Math.floor((elapsed / BOOM_DURATION) * FRAMES), FRAMES - 1);

      canvas.drawImageRect(
        sprite.image,
        {
          x: (firstFrame + frame) * width,
          y: 0,
          width,
          height: SHEETS[kind].height * sprite.scaleY,
        },
        {
          x: (column + 0.5) * CELL_SIZE - SIZE / 2,
          y: -(level + 0.5) * CELL_SIZE - SIZE / 2,
          width: SIZE,
          height: SIZE,
        },
        paint,
      );
    }
  };
}
