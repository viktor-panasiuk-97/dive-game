import { type SkCanvas, Skia, TileMode } from '@shopify/react-native-skia';
import type { LayoutRectangle } from 'react-native';

const SKY_COLORS = ['#7EC8F2', '#D6F0FF'].map((color) => Skia.Color(color));

const paint = Skia.Paint();
let paintHeight = 0;

/** Fills the world view with a top to bottom light blue gradient. */
export function drawSky(canvas: SkCanvas, layout: LayoutRectangle) {
  if (layout.height !== paintHeight) {
    const shader = Skia.Shader.MakeLinearGradient(
      { x: 0, y: 0 },
      { x: 0, y: layout.height },
      SKY_COLORS,
      null,
      TileMode.Clamp,
    );
    paint.setShader(shader);
    shader.dispose();
    paintHeight = layout.height;
  }

  canvas.drawRect({ x: 0, y: 0, width: layout.width, height: layout.height }, paint);
}
