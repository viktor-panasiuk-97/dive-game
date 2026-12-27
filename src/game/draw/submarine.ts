import { Skia, type SkCanvas } from '@shopify/react-native-skia';

import { loopFrame } from '@engine/animation/spriteFrame';
import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';
import type { SpriteSource } from '@engine/ui/Sprite';

import { SUBMARINE_IDS, SUBMARINES, type Submarine } from '@/constants/submarines';
import { DAMAGE_IMMUNITY_DURATION, type GameEntities, SUBMARINE_SIZE } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { getEaseFactor } from '@/utils/getEaseFactor';
import { getSteering } from '@/utils/getSteering';

const FRAME_SIZE = 200; // sheet px
const FRAMES = 6;
const DRILL_DURATION = 450; // ms
const DRILL_EFFECT_DURATION = 450; // ms
/** Puts the star of the effect on the tip of the drill. */
const DRILL_EFFECT_OFFSET = { x: 115, y: 32 }; // world px
const DRILL_EFFECT_SIZE = SUBMARINE_SIZE * 0.7; // world px
const FAN_IDLE_DURATION = 450; // ms
const FAN_MOVING_DURATION = FAN_IDLE_DURATION / 2; // ms

const createPartSheet = (source: SpriteSource, columns: number): WorldSheet => ({
  ...source,
  width: FRAME_SIZE * columns,
  height: FRAME_SIZE,
  cellWidth: FRAME_SIZE,
  cellHeight: FRAME_SIZE,
  maxScale: SUBMARINE_SIZE / FRAME_SIZE,
});

const SHAKE_ANGLE = 0.5; // degrees
const SHAKE_PERIOD = 250; // ms
const BOB_HEIGHT = 5; // world px
const BOB_PERIOD = 2000; // ms
/** How fast the bobbing starts and stops, so the submarine doesn't jump. */
const BOB_INERTIA = 200; // ms

const DRILL_EFFECT_SHEET = createPartSheet(SPRITE_SOURCES.effectsDrill6x200, FRAMES);

/** The parts share one frame box, so they're drawn over each other in this order. */
const createParts = (id: Submarine) => {
  const { sprite, drillSprite, fanSprite } = SUBMARINES[id];

  return [
    { sheet: createPartSheet(SPRITE_SOURCES[sprite], 1), frames: 1, duration: 1 },
    {
      sheet: createPartSheet(SPRITE_SOURCES[drillSprite], FRAMES),
      frames: FRAMES,
      duration: DRILL_DURATION,
      isDrill: true,
    },
    {
      sheet: createPartSheet(SPRITE_SOURCES[fanSprite], FRAMES),
      frames: FRAMES,
      duration: FAN_IDLE_DURATION,
      isFan: true,
    },
    {
      sheet: DRILL_EFFECT_SHEET,
      frames: FRAMES,
      duration: DRILL_EFFECT_DURATION,
      isDrillEffect: true,
    },
  ];
};

const PARTS = Object.fromEntries(SUBMARINE_IDS.map((id) => [id, createParts(id)])) as Record<
  Submarine,
  ReturnType<typeof createParts>
>;

/** Fades the parts as one image, so they don't show through each other. */
const fadePaint = Skia.Paint();

export const getSubmarineSheets = (id: Submarine) => PARTS[id].map(({ sheet }) => sheet);

/** Draws the submarine in world coordinates. */
export function createSubmarineDrawer({ images, paint }: WorldDrawerResources) {
  let bobStrength = 0;
  let bobTime = 0;

  return (canvas: SkCanvas, now: number, entities: GameEntities) => {
    const { submarine, gasoline } = entities;
    const direction = getSteering(entities);
    const isMoving = direction.x !== 0 || direction.y !== 0;
    const isIdle = !isMoving && !submarine.drilling && !submarine.drillTarget;

    bobStrength += (Number(isIdle) - bobStrength) * getEaseFactor(now - bobTime, BOB_INERTIA);
    bobTime = now;

    const bob = Math.sin((now / BOB_PERIOD) * Math.PI * 2) * BOB_HEIGHT * bobStrength;
    const target = {
      x: submarine.x + submarine.sink.x,
      y: -(submarine.y + submarine.sink.y + SUBMARINE_SIZE) + bob,
      width: SUBMARINE_SIZE,
      height: SUBMARINE_SIZE,
    };
    const centerX = target.x + SUBMARINE_SIZE / 2;
    const centerY = target.y + SUBMARINE_SIZE / 2;

    const isFading = entities.immunityTime > 0;

    if (isFading) {
      const fadeProgress = 1 - entities.immunityTime / DAMAGE_IMMUNITY_DURATION;

      fadePaint.setAlphaf(1 - Math.sin(fadeProgress * Math.PI));
      canvas.saveLayer(fadePaint);
    }

    canvas.save();
    canvas.translate(centerX, centerY);
    canvas.scale(submarine.side, 1);
    const shake = isMoving ? Math.sin((now / SHAKE_PERIOD) * Math.PI * 2) * SHAKE_ANGLE : 0;
    canvas.rotate(submarine.pitch * -90 + shake, 0, 0);
    canvas.translate(-centerX, -centerY);

    for (const { sheet, frames, duration, isDrill, isFan, isDrillEffect } of PARTS[submarine.id]) {
      if (isDrillEffect && !submarine.drillTarget) continue;

      const sprite = images.get(sheet.source);

      if (!sprite) continue;

      const width = FRAME_SIZE * sprite.scaleX;
      const loopDuration = isFan && isMoving ? FAN_MOVING_DURATION : duration;
      const isStill = (isDrill && !submarine.drilling) || (isFan && gasoline <= 0);

      canvas.drawImageRect(
        sprite.image,
        {
          x: isStill ? 0 : loopFrame(now, frames, loopDuration) * width,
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

    if (isFading) canvas.restore();
  };
}
