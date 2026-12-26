import { Skia, TileMode } from '@shopify/react-native-skia';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE } from '@/game/entities';

const DEPTH_HEIGHT = CELL_SIZE * 40; // world px

/** Paint of a gradient that darkens from the water surface down to `maxOpacity`. */
export function createDepthShade(maxOpacity: number) {
  const colors = [0, maxOpacity].map((opacity) => Skia.Color(`rgba(3, 18, 60, ${opacity})`));
  const paint = Skia.Paint();
  paint.setAntiAlias(false);
  let depthMap: readonly string[] | null = null;
  let surfaceRow = 0;

  return {
    paint,
    /** Places the gradient in the map and returns the row of the water surface. */
    measure: (map: readonly string[]) => {
      if (map === depthMap) return surfaceRow;

      surfaceRow = map.findIndex((row) => row.includes(LEVEL_CHARS.water));
      const top = (surfaceRow + 1 - map.length) * CELL_SIZE;
      const shader = Skia.Shader.MakeLinearGradient(
        { x: 0, y: top },
        { x: 0, y: top + DEPTH_HEIGHT },
        colors,
        null,
        TileMode.Clamp,
      );
      paint.setShader(shader);
      shader.dispose();
      depthMap = map;

      return surfaceRow;
    },
    dispose: () => paint.dispose(),
  };
}
