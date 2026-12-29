import { PaintStyle, Skia } from '@shopify/react-native-skia';

import { CELL_SIZE } from '@/game/entities';
import { getUnloadArea } from '@/game/getUnloadArea';
import { isCanvasRectVisible } from './isCanvasRectVisible';
import type { ObjectDrawer, WorldObject } from './worldObject';

const STROKE_WIDTH = CELL_SIZE * 0.03; // world px
const DASH = [CELL_SIZE * 0.15, CELL_SIZE * 0.1]; // world px
const FADE_PERIOD = 2000; // ms
const MIN_OPACITY = 0.5;

const paint = Skia.Paint();
paint.setColor(Skia.Color('lime'));
paint.setStyle(PaintStyle.Stroke);
paint.setStrokeWidth(STROKE_WIDTH);
paint.setPathEffect(Skia.PathEffect.MakeDash(DASH, 0));

const drawUnloadArea: ObjectDrawer = (canvas, entities, now) => {
  const wave = (1 + Math.sin((now / FADE_PERIOD) * Math.PI * 2)) / 2;
  paint.setAlphaf(MIN_OPACITY + (1 - MIN_OPACITY) * wave);

  canvas.drawRect(getUnloadArea(entities, entities.boat.config.size), paint);
};

/** The outline of the area at the barge, from the water surface down, where resources are unloaded. */
export const UNLOAD_AREA_OBJECT: WorldObject = {
  isActive: (entities, view) =>
    isCanvasRectVisible(view, getUnloadArea(entities, entities.boat.config.size), STROKE_WIDTH),
  createDrawer: () => drawUnloadArea,
};
