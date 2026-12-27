import { PaintStyle, type SkCanvas, Skia } from '@shopify/react-native-skia';

import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { getUnloadArea } from '@/utils/getUnloadArea';

const STROKE_WIDTH = CELL_SIZE * 0.03; // world px
const DASH = [CELL_SIZE * 0.15, CELL_SIZE * 0.1]; // world px
const FADE_PERIOD = 2000; // ms
const MIN_OPACITY = 0.5;

const paint = Skia.Paint();
paint.setColor(Skia.Color('lime'));
paint.setStyle(PaintStyle.Stroke);
paint.setStrokeWidth(STROKE_WIDTH);
paint.setPathEffect(Skia.PathEffect.MakeDash(DASH, 0));

/** Outlines the area at the barge, from the water surface down, where resources are unloaded. */
export function drawUnloadArea(canvas: SkCanvas, now: number, { map, boat }: GameEntities) {
  const wave = (1 + Math.sin((now / FADE_PERIOD) * Math.PI * 2)) / 2;
  paint.setAlphaf(MIN_OPACITY + (1 - MIN_OPACITY) * wave);

  canvas.drawRect(getUnloadArea(map, boat.config.size), paint);
}
