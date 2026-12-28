import { Skia, TileMode } from '@shopify/react-native-skia';

import { CELL_SIZE, type GameEntities } from '@/game/entities';

const DEPTH_HEIGHT = CELL_SIZE * 40; // world px

/** Paint of a gradient that darkens from the water surface down to `maxOpacity`. */
export function createDepthShade(maxOpacity: number) {
  const colors = [0, maxOpacity].map((opacity) => Skia.Color(`rgba(3, 18, 60, ${opacity})`));
  const paint = Skia.Paint();
  paint.setAntiAlias(false);
  let depthMap: readonly string[] | null = null;

  return {
    paint,
    /** Places the gradient in the map, from its water surface down. */
    measure: ({ map, surfaceRow }: Pick<GameEntities, 'map' | 'surfaceRow'>) => {
      if (map === depthMap) return;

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
    },
    dispose: () => paint.dispose(),
  };
}
