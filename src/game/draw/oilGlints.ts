import {
  BlendMode,
  BlurStyle,
  FilterMode,
  MipmapMode,
  PaintStyle,
  type SkCanvas,
  Skia,
  type SkPaint,
  type SkRSXform,
  StrokeCap,
} from '@shopify/react-native-skia';

import type { VisibleArea } from '@engine/loop/visibleRange';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE } from '@/game/entities';
import { getCellCenter } from '@/utils/getCellCenter';

const MAX_OPACITY = 0.22;
const WIDTH = 0.06; // part of the cell
const BLUR = 0.02; // part of the cell
const PERIOD = 3500; // ms
const DRIFT_X = 0.12; // part of the cell
const DRIFT_Y = 0.08; // part of the cell
const START_SIZE = 0.85;
const SIZE_GROWTH = 0.3;
const SPREAD = 0.1; // part of the cell, between the places of the glints
// Irrational steps keep neighboring cells out of step
const COLUMN_PHASE = 0.618;
const LEVEL_PHASE = 0.381;

const IMAGE_CELL = 200; // image px per cell
const IMAGE_WIDTH = 0.44 * IMAGE_CELL; // image px
const IMAGE_HEIGHT = 0.32 * IMAGE_CELL; // image px
const SAMPLING = { filter: FilterMode.Linear, mipmap: MipmapMode.None };

/** Read by `drawAtlas` like an `SkRSXform`, but can be reused without a native object. */
type Transform = { scos: number; ssin: number; tx: number; ty: number };

/** The white streak with soft edges, in the middle of its image. */
function createStreakImage() {
  const surface = Skia.Surface.Make(IMAGE_WIDTH, IMAGE_HEIGHT);

  if (!surface) return null;

  const paint = Skia.Paint();
  paint.setColor(Skia.Color('white'));
  paint.setStyle(PaintStyle.Stroke);
  paint.setStrokeWidth(WIDTH);
  paint.setStrokeCap(StrokeCap.Round);
  paint.setAntiAlias(true);
  paint.setMaskFilter(Skia.MaskFilter.MakeBlur(BlurStyle.Normal, BLUR, true));

  // A streak in a cell one unit wide, centered on the origin.
  const path = Skia.Path.MakeFromSVGString('M-0.14 0.05 Q-0.03 -0.09 0.14 -0.03')!;
  const canvas = surface.getCanvas();

  canvas.translate(IMAGE_WIDTH / 2, IMAGE_HEIGHT / 2);
  canvas.scale(IMAGE_CELL, IMAGE_CELL);
  canvas.drawPath(path, paint);
  surface.flush();

  const image = surface.makeImageSnapshot();

  paint.dispose();
  path.dispose();
  surface.dispose();

  return image;
}

/** Soft highlights drifting over the oil cells in view, all drawn with a single `drawAtlas` call. */
export function createOilGlints() {
  const image = createStreakImage();
  const source = Skia.XYWHRect(0, 0, IMAGE_WIDTH, IMAGE_HEIGHT);
  const sources: (typeof source)[] = [];
  const transforms: Transform[] = [];
  const colors: Float32Array[] = [];
  const transformPool: Transform[] = [];
  const colorPool: Float32Array[] = [];

  const add = (x: number, y: number, size: number, opacity: number) => {
    const index = sources.length;
    const transform = (transformPool[index] ??= { scos: 1, ssin: 0, tx: 0, ty: 0 });
    const color = (colorPool[index] ??= Float32Array.of(1, 1, 1, 1));
    const scale = (size * CELL_SIZE) / IMAGE_CELL;

    transform.scos = scale;
    transform.tx = x - (IMAGE_WIDTH * scale) / 2;
    transform.ty = y - (IMAGE_HEIGHT * scale) / 2;
    color[3] = opacity;
    sources.push(source);
    transforms.push(transform);
    colors.push(color);
  };

  return {
    draw: (
      canvas: SkCanvas,
      view: VisibleArea,
      map: readonly string[],
      now: number,
      paint: SkPaint,
    ) => {
      if (!image) return;

      const firstColumn = Math.max(0, Math.floor(view.left / CELL_SIZE));
      const lastColumn = Math.min(map[0].length, Math.ceil(view.right / CELL_SIZE));
      const firstLevel = Math.max(0, Math.floor(view.bottom / CELL_SIZE));
      const lastLevel = Math.min(map.length, Math.ceil(view.top / CELL_SIZE));

      for (let level = firstLevel; level < lastLevel; level++) {
        const cells = map[map.length - 1 - level];

        for (let column = firstColumn; column < lastColumn; column++) {
          if (cells[column] !== LEVEL_CHARS.oil) continue;

          const phase = column * COLUMN_PHASE + level * LEVEL_PHASE;
          const cycle = (now / PERIOD + phase) % 1;
          const drift = cycle - 0.5;
          const offsetX = ((column + level) % 3) - 1;
          const offsetY = ((column + level * 2) % 3) - 1;

          add(
            getCellCenter(column) + (offsetX * SPREAD + drift * DRIFT_X) * CELL_SIZE,
            -getCellCenter(level) + (offsetY * SPREAD - drift * DRIFT_Y) * CELL_SIZE,
            START_SIZE + SIZE_GROWTH * cycle,
            Math.sin(cycle * Math.PI) * MAX_OPACITY,
          );
        }
      }

      if (sources.length === 0) return;

      // `Modulate` multiplies the white streak by each glint's color, which sets its opacity
      canvas.drawAtlas(
        image,
        sources,
        transforms as unknown as SkRSXform[],
        paint,
        BlendMode.Modulate,
        colors,
        SAMPLING,
      );
      sources.length = 0;
      transforms.length = 0;
      colors.length = 0;
    },
    dispose: () => image?.dispose(),
  };
}
