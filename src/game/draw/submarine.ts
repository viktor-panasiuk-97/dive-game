import { Skia } from '@shopify/react-native-skia';

import { loopFrame } from '@engine/animation/spriteFrame';
import type { SpriteSource } from '@engine/ui/Sprite';

import { SUBMARINE_IDS, SUBMARINES, type Submarine } from '@/constants/submarines';
import { DAMAGE_IMMUNITY_DURATION, SUBMARINE_SIZE } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { getEaseFactor } from '@/utils/getEaseFactor';
import { getSteering } from '@/utils/getSteering';
import { isOnBottom } from '@/utils/isOnBottom';
import { isSinkingFast } from '@/utils/isSinkingFast';
import { createSheet } from './sheet';
import { drawShieldBubble } from './shieldBubble';
import type { WorldObject } from './worldObject';

const FRAME_SIZE = 200; // sheet px
const FRAMES = 6;
const DRILL_DURATION = 450; // ms
const DRILL_EFFECT_DURATION = 450; // ms
/** Puts the star of the effect on the tip of the drill. */
const DRILL_EFFECT_OFFSET = { x: 115, y: 32 }; // world px
const DRILL_EFFECT_SIZE = SUBMARINE_SIZE * 0.7; // world px
const FAN_IDLE_DURATION = 450; // ms
const FAN_MOVING_DURATION = FAN_IDLE_DURATION / 2; // ms

const createPartSheet = (source: SpriteSource, columns: number) =>
  createSheet(source, { frameWidth: FRAME_SIZE, columns, drawWidth: SUBMARINE_SIZE });

const SHAKE_ANGLE = 0.5; // degrees
const SHAKE_PERIOD = 250; // ms
const BOB_HEIGHT = 5; // world px
const BOB_PERIOD = 2000; // ms
/** How fast the bobbing starts and stops, so the submarine doesn't jump. */
const BOB_INERTIA = 200; // ms
/** Back and forth along the nose while a cell is drilled. */
const DIG_DISTANCE = 3; // world px
const DIG_PERIOD = 200; // ms
/** How fast it starts; it stops at once when the cell breaks. */
const DIG_INERTIA = 80; // ms
/** Rocking and swaying while it sinks fast. */
const WOBBLE_ANGLE = 12; // degrees
const WOBBLE_SWAY = 8; // world px
const WOBBLE_PERIOD = 600; // ms
const WOBBLE_INERTIA = 200; // ms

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

export const SUBMARINE_OBJECT: WorldObject = {
  getSheets: ({ submarine }) => PARTS[submarine.id].map(({ sheet }) => sheet),
  createDrawer: (drawSprite) => {
    let bobStrength = 0;
    let digStrength = 0;
    let wobbleStrength = 0;
    let lastTime = 0;

    return (canvas, entities, now) => {
      if (entities.wrecked) return;

      const { submarine, gasoline } = entities;
      const direction = getSteering(entities);
      const isMoving = direction.x !== 0 || direction.y !== 0;
      const isIdle = !isMoving && !submarine.drilling && !submarine.drillTarget;

      const isDigging = !!submarine.drillTarget;
      const delta = now - lastTime;

      bobStrength += (Number(isIdle) - bobStrength) * getEaseFactor(delta, BOB_INERTIA);
      digStrength = isDigging
        ? digStrength + (1 - digStrength) * getEaseFactor(delta, DIG_INERTIA)
        : 0;
      const isWobbling = isSinkingFast(entities) && !isOnBottom(entities);
      wobbleStrength +=
        (Number(isWobbling) - wobbleStrength) * getEaseFactor(delta, WOBBLE_INERTIA);
      lastTime = now;

      const bob = Math.sin((now / BOB_PERIOD) * Math.PI * 2) * BOB_HEIGHT * bobStrength;
      const dig = Math.sin((now / DIG_PERIOD) * Math.PI * 2) * DIG_DISTANCE * digStrength;
      const wobble = Math.sin((now / WOBBLE_PERIOD) * Math.PI * 2) * wobbleStrength;
      const target = {
        x: submarine.x + submarine.sink.x + wobble * WOBBLE_SWAY,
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
      canvas.rotate(submarine.pitch * -90 + shake + wobble * WOBBLE_ANGLE, 0, 0);
      canvas.translate(dig - centerX, -centerY);

      for (const { sheet, frames, duration, isDrill, isFan, isDrillEffect } of PARTS[
        submarine.id
      ]) {
        if (isDrillEffect && !submarine.drillTarget) continue;

        const loopDuration = isFan && isMoving ? FAN_MOVING_DURATION : duration;
        const isStill = (isDrill && !submarine.drilling) || (isFan && gasoline <= 0);
        const size = isDrillEffect ? DRILL_EFFECT_SIZE : SUBMARINE_SIZE;

        drawSprite(
          canvas,
          sheet,
          isStill ? 0 : loopFrame(now, frames, loopDuration),
          0,
          isDrillEffect ? target.x + DRILL_EFFECT_OFFSET.x : target.x,
          isDrillEffect ? target.y + DRILL_EFFECT_OFFSET.y : target.y,
          size,
          size,
        );
      }

      canvas.restore();

      if (entities.shield > 0) drawShieldBubble(canvas, centerX, centerY, now);

      if (isFading) canvas.restore();
    };
  },
};
