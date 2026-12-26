import type { SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';

import coalBoom from '@assets/images/objects/resources/coal_boom_6x200.webp';
import goldBoom from '@assets/images/objects/resources/gold_boom_6x200.webp';
import silverBoom from '@assets/images/objects/resources/silver_boom_6x200.webp';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { BOOM_DURATION } from '@/game/systems/boom';

const FRAME_SIZE = 200; // sheet px
const FRAMES = 6;
const SIZE = CELL_SIZE * 1.4; // world px

const createBoomSheet = (source: WorldSheet['source']): WorldSheet => ({
  source,
  width: FRAME_SIZE * FRAMES,
  height: FRAME_SIZE,
  cellWidth: FRAME_SIZE,
  cellHeight: FRAME_SIZE,
  maxScale: SIZE / FRAME_SIZE,
});

const SHEETS = {
  coal: createBoomSheet(coalBoom),
  silver: createBoomSheet(silverBoom),
  gold: createBoomSheet(goldBoom),
};

export const BOOM_SHEETS: WorldSheet[] = Object.values(SHEETS);

/** Draws the resource explosions over their cells, in world coordinates. */
export function createBoomDrawer({ images, paint }: WorldDrawerResources) {
  return (canvas: SkCanvas, { booms }: GameEntities) => {
    for (const { column, level, resource, elapsed } of booms) {
      const sprite = images.get(SHEETS[resource].source);

      if (!sprite) continue;

      const width = FRAME_SIZE * sprite.scaleX;
      const frame = Math.min(Math.floor((elapsed / BOOM_DURATION) * FRAMES), FRAMES - 1);

      canvas.drawImageRect(
        sprite.image,
        { x: frame * width, y: 0, width, height: FRAME_SIZE * sprite.scaleY },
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
