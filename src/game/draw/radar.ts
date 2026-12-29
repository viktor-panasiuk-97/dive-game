import { BlurStyle, PaintStyle, Skia, StrokeCap } from '@shopify/react-native-skia';

import { CELL_SIZE } from '@/game/entities';
import { getCellCenter } from '@/utils/getCellCenter';
import type { ObjectDrawer, WorldObject } from './worldObject';

const WAVE_COLOR = 'darkgreen';
const WAVE_OPACITY = 0.3;
const MARK_COLOR = 'white';
const MARK_SHADOW_COLOR = 'black';
const MARK_SHADOW_OPACITY = 0.7;
const MARK_SHADOW_OFFSET = 0.06; // part of the mark
const MARK_SHADOW_BLUR = 0.03; // part of the mark
const MARK_SIZE = CELL_SIZE / 2; // world px
const MARK_WIDTH = 0.08; // part of the mark
const BLINK_PHASE_DURATION = 200; // ms

const wavePaint = Skia.Paint();
wavePaint.setColor(Skia.Color(WAVE_COLOR));
wavePaint.setAlphaf(WAVE_OPACITY);
wavePaint.setAntiAlias(true);

const markPaint = Skia.Paint();
markPaint.setColor(Skia.Color(MARK_COLOR));
markPaint.setStyle(PaintStyle.Stroke);
markPaint.setStrokeWidth(MARK_WIDTH);
markPaint.setStrokeCap(StrokeCap.Round);
markPaint.setAntiAlias(true);

const shadowPaint = markPaint.copy();
shadowPaint.setColor(Skia.Color(MARK_SHADOW_COLOR));
shadowPaint.setAlphaf(MARK_SHADOW_OPACITY);
shadowPaint.setMaskFilter(Skia.MaskFilter.MakeBlur(BlurStyle.Normal, MARK_SHADOW_BLUR, true));

// A question mark in a box one unit wide, centered on the origin.
const mark = Skia.Path.MakeFromSVGString(
  'M-0.15 -0.15 C-0.15 -0.35 0.15 -0.35 0.15 -0.15 C0.15 0 0 0 0 0.12 M0 0.27 L0 0.271',
)!;

const drawRadar: ObjectDrawer = (canvas, { radar }) => {
  if (!radar) return;

  if (radar.radius < radar.range) canvas.drawCircle(radar.x, -radar.y, radar.radius, wavePaint);

  if (Math.floor(radar.blinkTime / BLINK_PHASE_DURATION) % 2 !== 0) return;

  for (const { column, level } of radar.marks) {
    const x = getCellCenter(column);
    const y = getCellCenter(level);

    if (Math.hypot(x - radar.x, y - radar.y) > radar.radius) continue;

    canvas.save();
    canvas.translate(x, -y);
    canvas.scale(MARK_SIZE, MARK_SIZE);
    canvas.save();
    canvas.translate(MARK_SHADOW_OFFSET, MARK_SHADOW_OFFSET);
    canvas.drawPath(mark, shadowPaint);
    canvas.restore();
    canvas.drawPath(mark, markPaint);
    canvas.restore();
  }
};

/** The radar wave and the blinking question marks on the cells it found something in. */
export const RADAR_OBJECT: WorldObject = {
  isActive: ({ radar }) => radar !== null,
  createDrawer: () => drawRadar,
};
