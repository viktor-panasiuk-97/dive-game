import type { SkCanvas } from '@shopify/react-native-skia';

import { loopFrame } from '@engine/animation/spriteFrame';
import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';

import drillEffect from '@assets/images/effects/drill_6x200.webp';
import body from '@assets/images/submarine/body.webp';
import drill from '@assets/images/submarine/drill_6x200.webp';
import fan from '@assets/images/submarine/fan_6x200.webp';
import { type GameEntities, SUBMARINE_SIZE } from '@/game/entities';

const FRAME_SIZE = 200; // sheet px
const FRAMES = 6;
const DRILL_DURATION = 450; // ms
const DRILL_EFFECT_DURATION = 450; // ms
/** Puts the star of the effect on the tip of the drill. */
const DRILL_EFFECT_OFFSET = { x: 115, y: 32 }; // world px
const DRILL_EFFECT_SIZE = SUBMARINE_SIZE * 0.7; // world px
const FAN_IDLE_DURATION = 450; // ms
const FAN_MOVING_DURATION = FAN_IDLE_DURATION / 2; // ms

const createPartSheet = (source: WorldSheet['source'], columns: number): WorldSheet => ({
  source,
  width: FRAME_SIZE * columns,
  height: FRAME_SIZE,
  cellWidth: FRAME_SIZE,
  cellHeight: FRAME_SIZE,
  maxScale: SUBMARINE_SIZE / FRAME_SIZE,
});

const SHAKE_ANGLE = 0.5; // degrees
const SHAKE_PERIOD = 250; // ms

/** The parts share one frame box, so they're drawn over each other in this order. */
const PARTS = [
  { sheet: createPartSheet(body, 1), frames: 1, duration: 1 },
  {
    sheet: createPartSheet(drill, FRAMES),
    frames: FRAMES,
    duration: DRILL_DURATION,
    isDrill: true,
  },
  { sheet: createPartSheet(fan, FRAMES), frames: FRAMES, duration: FAN_IDLE_DURATION, isFan: true },
  {
    sheet: createPartSheet(drillEffect, FRAMES),
    frames: FRAMES,
    duration: DRILL_EFFECT_DURATION,
    isDrillEffect: true,
  },
];

export const SUBMARINE_SHEETS = PARTS.map(({ sheet }) => sheet);

/** Draws the submarine in world coordinates. */
export function createSubmarineDrawer({ images, paint }: WorldDrawerResources) {
  return (canvas: SkCanvas, now: number, { submarine, direction }: GameEntities) => {
    const isMoving = direction.x !== 0 || direction.y !== 0;
    const target = {
      x: submarine.x + submarine.sink.x,
      y: -(submarine.y + submarine.sink.y + SUBMARINE_SIZE),
      width: SUBMARINE_SIZE,
      height: SUBMARINE_SIZE,
    };
    const centerX = target.x + SUBMARINE_SIZE / 2;
    const centerY = target.y + SUBMARINE_SIZE / 2;

    canvas.save();
    canvas.translate(centerX, centerY);
    canvas.scale(submarine.side, 1);
    const shake = isMoving ? Math.sin((now / SHAKE_PERIOD) * Math.PI * 2) * SHAKE_ANGLE : 0;
    canvas.rotate(submarine.pitch * -90 + shake, 0, 0);
    canvas.translate(-centerX, -centerY);

    for (const { sheet, frames, duration, isDrill, isFan, isDrillEffect } of PARTS) {
      if (isDrillEffect && !submarine.drillTarget) continue;

      const sprite = images.get(sheet.source);

      if (!sprite) continue;

      const width = FRAME_SIZE * sprite.scaleX;
      const loopDuration = isFan && isMoving ? FAN_MOVING_DURATION : duration;

      canvas.drawImageRect(
        sprite.image,
        {
          x: isDrill && !submarine.drilling ? 0 : loopFrame(now, frames, loopDuration) * width,
          y: 0,
          width,
          height: FRAME_SIZE * sprite.scaleY,
        },
        isDrillEffect
          ? {
              width: DRILL_EFFECT_SIZE,
              height: DRILL_EFFECT_SIZE,
              x: target.x + DRILL_EFFECT_OFFSET.x,
              y: target.y + DRILL_EFFECT_OFFSET.y,
            }
          : target,
        paint,
      );
    }

    canvas.restore();
  };
}
