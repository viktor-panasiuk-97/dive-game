import { PaintStyle, type SkCanvas, Skia, StrokeCap } from '@shopify/react-native-skia';

import { CELL_SIZE, type GameEntities, RADAR_RADIUS } from '@/game/entities';
import { hasCellContent } from '@/utils/hasCellContent';

const RADAR_COLOR = 'darkgreen';
const WAVE_OPACITY = 0.3;
const MARK_WIDTH = 0.08; // part of the cell

type View = { left: number; right: number; bottom: number; top: number };

const wavePaint = Skia.Paint();
wavePaint.setColor(Skia.Color(RADAR_COLOR));
wavePaint.setAlphaf(WAVE_OPACITY);
wavePaint.setAntiAlias(true);

const markPaint = Skia.Paint();
markPaint.setColor(Skia.Color(RADAR_COLOR));
markPaint.setStyle(PaintStyle.Stroke);
markPaint.setStrokeWidth(MARK_WIDTH);
markPaint.setStrokeCap(StrokeCap.Round);
markPaint.setAntiAlias(true);

// A question mark in a cell one unit wide, centered on the origin.
const mark = Skia.Path.MakeFromSVGString(
  'M-0.15 -0.15 C-0.15 -0.35 0.15 -0.35 0.15 -0.15 C0.15 0 0 0 0 0.12 M0 0.27 L0 0.271',
)!;

/** Draws the radar wave and a question mark on each cell in view it found something in. */
export function drawRadar(canvas: SkCanvas, view: View, entities: GameEntities) {
  const { map, radar } = entities;

  if (!radar) return;

  const firstColumn = Math.max(0, Math.floor(view.left / CELL_SIZE));
  const lastColumn = Math.min(map[0].length, Math.ceil(view.right / CELL_SIZE));
  const firstLevel = Math.max(0, Math.floor(view.bottom / CELL_SIZE));
  const lastLevel = Math.min(map.length, Math.ceil(view.top / CELL_SIZE));

  for (let level = firstLevel; level < lastLevel; level++) {
    for (let column = firstColumn; column < lastColumn; column++) {
      if (!hasCellContent(entities, column, level)) continue;

      const x = (column + 0.5) * CELL_SIZE;
      const y = (level + 0.5) * CELL_SIZE;

      if (Math.hypot(x - radar.x, y - radar.y) > radar.radius) continue;

      canvas.save();
      canvas.translate(x, -y);
      canvas.scale(CELL_SIZE, CELL_SIZE);
      canvas.drawPath(mark, markPaint);
      canvas.restore();
    }
  }

  if (radar.radius < RADAR_RADIUS) canvas.drawCircle(radar.x, -radar.y, radar.radius, wavePaint);
}
