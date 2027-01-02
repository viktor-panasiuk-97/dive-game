import { PaintStyle, type SkCanvas, Skia } from '@shopify/react-native-skia';

import { SUBMARINE_SIZE } from '@/game/entities';

const RADIUS = SUBMARINE_SIZE * 0.56; // world px
const FILL_OPACITY = 0.14;
const EDGE_OPACITY = 0.7;
const EDGE_WIDTH = 4; // world px
const GLARE_OPACITY = 0.8;
const GLARE_WIDTH = 7; // world px
const GLARE_RADIUS = RADIUS * 0.8;
const GLARE_START = 200; // degrees
const GLARE_SWEEP = 50; // degrees
const PULSE_SCALE = 0.02;
const PULSE_PERIOD = 1600; // ms
const EXTENT = RADIUS + EDGE_WIDTH; // world px

const createPaint = (color: string, opacity: number, strokeWidth?: number) => {
  const paint = Skia.Paint();

  paint.setColor(Skia.Color(color));
  paint.setAlphaf(opacity);
  paint.setAntiAlias(true);

  if (strokeWidth) {
    paint.setStyle(PaintStyle.Stroke);
    paint.setStrokeWidth(strokeWidth);
  }

  return paint;
};

const fillPaint = createPaint('#7fd8ff', FILL_OPACITY);
const edgePaint = createPaint('#b5ecff', EDGE_OPACITY, EDGE_WIDTH);
const glarePaint = createPaint('#ffffff', GLARE_OPACITY, GLARE_WIDTH);

const glare = Skia.PathBuilder.Make()
  .addArc(
    Skia.XYWHRect(-GLARE_RADIUS, -GLARE_RADIUS, GLARE_RADIUS * 2, GLARE_RADIUS * 2),
    GLARE_START,
    GLARE_SWEEP,
  )
  .build();

/** Recorded once, so a frame only places and draws it. */
function recordBubble() {
  const recorder = Skia.PictureRecorder();
  const canvas = recorder.beginRecording(Skia.XYWHRect(-EXTENT, -EXTENT, EXTENT * 2, EXTENT * 2));

  canvas.drawCircle(0, 0, RADIUS, fillPaint);
  canvas.drawCircle(0, 0, RADIUS, edgePaint);
  canvas.drawPath(glare, glarePaint);

  return recorder.finishRecordingAsPicture();
}

const bubble = recordBubble();

/** A pulsing bubble around the submarine's center. */
export function drawShieldBubble(canvas: SkCanvas, x: number, y: number, now: number) {
  const scale = 1 + Math.sin((now / PULSE_PERIOD) * Math.PI * 2) * PULSE_SCALE;

  canvas.save();
  canvas.translate(x, y);
  canvas.scale(scale, scale);
  canvas.drawPicture(bubble);
  canvas.restore();
}
