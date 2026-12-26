import type { SkCanvas } from '@shopify/react-native-skia';

import { loopFrame } from '@engine/animation/spriteFrame';
import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';

import { FISH, FISH_KINDS, FISH_SIZES } from '@/constants/fish';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';

const FRAME_WIDTH = 300; // sheet px
const FRAME_HEIGHT = 200; // sheet px
const FRAMES = 6;
const SWIM_DURATION = 700; // ms
const MAX_WIDTH = Math.max(...FISH_KINDS.map((kind) => FISH[kind].width)) * Math.max(...FISH_SIZES); // world px

export const FISH_SHEET: WorldSheet = {
  ...SPRITE_SOURCES.objectsFishSheet,
  width: FRAME_WIDTH * FRAMES,
  height: FRAME_HEIGHT * FISH_KINDS.length,
  cellWidth: FRAME_WIDTH,
  cellHeight: FRAME_HEIGHT,
  maxScale: MAX_WIDTH / FRAME_WIDTH,
};

type View = { left: number; right: number; bottom: number; top: number };

/** Draws the fish in view, facing the way they swim, in world coordinates. */
export function createFishDrawer({ images, paint }: WorldDrawerResources) {
  // Reused every frame: Skia reads the rects during the call
  const source = { x: 0, y: 0, width: 0, height: 0 };
  const target = { x: 0, y: 0, width: 0, height: 0 };

  return (canvas: SkCanvas, now: number, view: View, { fish }: GameEntities) => {
    const sprite = images.get(FISH_SHEET.source);

    if (!sprite) return;

    source.width = FRAME_WIDTH * sprite.scaleX;
    source.height = FRAME_HEIGHT * sprite.scaleY;
    source.x = loopFrame(now, FRAMES, SWIM_DURATION) * source.width;

    for (const { kind, x, level, size, side } of fish) {
      const { row } = FISH[kind];
      const width = FISH[kind].width * size;
      const height = (width * FRAME_HEIGHT) / FRAME_WIDTH;
      const y = (level + 0.5) * CELL_SIZE;

      if (x + width / 2 < view.left || x - width / 2 > view.right) continue;
      if (y + height / 2 < view.bottom || y - height / 2 > view.top) continue;

      source.y = row * source.height;
      target.x = -width / 2;
      target.y = -height / 2;
      target.width = width;
      target.height = height;

      canvas.save();
      canvas.translate(x, -y);
      canvas.scale(side, 1);
      canvas.drawImageRect(sprite.image, source, target, paint);
      canvas.restore();
    }
  };
}
