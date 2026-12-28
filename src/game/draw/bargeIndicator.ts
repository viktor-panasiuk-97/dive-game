import { type SkCanvas, Skia } from '@shopify/react-native-skia';
import type { LayoutRectangle } from 'react-native';

import { clamp } from '@engine/math/clamp';
import { getUiScale } from '@engine/ui/uiScale';

import type { GameEntities } from '@/game/entities';
import { getAlarmPeriod } from '@/utils/getAlarmPeriod';
import { getBargeRect } from './barge';

const SIZE = 16; // dp
const ALARM_SCALE = 2;
const EDGE_INSET = 48; // dp, keeps it clear of the bars at the top

const paint = Skia.Paint();
paint.setColor(Skia.Color('lime'));
paint.setAntiAlias(true);

// Points right, one unit long and centered on the origin.
const triangle = Skia.Path.MakeFromSVGString('M0.5 0 L-0.5 -0.45 L-0.5 0.45 Z')!;

/** While the barge is off screen, draws a triangle at the screen edge pointing to it, in screen coordinates. */
export function drawBargeIndicator(
  canvas: SkCanvas,
  entities: GameEntities,
  { width, height }: LayoutRectangle,
) {
  const { camera, boat } = entities;
  const barge = getBargeRect(entities, boat.config.size);
  const left = (barge.x - camera.x) * camera.scale;
  const top = height + (barge.y + camera.y) * camera.scale;
  const right = left + barge.width * camera.scale;
  const bottom = top + barge.height * camera.scale;

  if (right > 0 && left < width && bottom > 0 && top < height) return;

  const dx = (left + right - width) / 2;
  const dy = (top + bottom - height) / 2;
  const uiScale = getUiScale({ width, height });
  const inset = EDGE_INSET * uiScale;
  const reach = Math.min((width / 2 - inset) / Math.abs(dx), (height / 2 - inset) / Math.abs(dy));
  const size = (getAlarmPeriod(entities) === null ? SIZE : SIZE * ALARM_SCALE) * uiScale;

  canvas.save();
  canvas.translate(width / 2 + dx * clamp(reach, 0, 1), height / 2 + dy * clamp(reach, 0, 1));
  canvas.rotate((Math.atan2(dy, dx) * 180) / Math.PI, 0, 0);
  canvas.scale(size, size);
  canvas.drawPath(triangle, paint);
  canvas.restore();
}
