import type { SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';

import { BOAT_IDS, BOATS, type BoatConfig } from '@/constants/boats';
import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';

const SCALE = 0.567; // world px per sheet px of a size 1 boat
const WIDTH = 700; // sheet px
const HEIGHT = 300; // sheet px
const DRAFT_LINE = 232; // sheet px from the top, the hull below it is below the waterline
const WATERLINE_OFFSET = CELL_SIZE * 0.2; // world px below the top of the surface cell
const HULL_LENGTH = 688; // sheet px
const BOB_HEIGHT = 4; // world px
const BOB_PERIOD = 3000; // ms

/** One sheet per boat sprite, all framed alike: same size, hull length and keel line. */
export const BARGE_SHEETS = Object.fromEntries(
  BOAT_IDS.map((boat) => {
    const { sprite, size } = BOATS[boat];

    return [
      sprite,
      { ...SPRITE_SOURCES[sprite], width: WIDTH, height: HEIGHT, maxScale: SCALE * size },
    ];
  }),
) as Record<BoatConfig['sprite'], WorldSheet>;

export const getBargeLength = (size: number) => HULL_LENGTH * SCALE * size; // world px

/** Canvas y of the top of the water surface cells in world coordinates. */
export const getSurfaceTop = (map: readonly string[]) =>
  (map.findIndex((row) => row.includes(LEVEL_CHARS.water)) - map.length) * CELL_SIZE;

/** Canvas y of the line the barge floats on. */
export const getWaterlineY = (map: readonly string[]) => getSurfaceTop(map) + WATERLINE_OFFSET;

/** Frame of the barge sprite in world coordinates. */
export const getBargeRect = (map: readonly string[], size: number) => ({
  x: (map[0].length * CELL_SIZE - WIDTH * SCALE * size) / 2,
  y: getWaterlineY(map) - DRAFT_LINE * SCALE * size,
  width: WIDTH * SCALE * size,
  height: HEIGHT * SCALE * size,
});

/** World y of the highest drawn point of the barge. */
export const getBargeTop = (map: readonly string[], { size, artTop }: BoatConfig) =>
  getBargeRect(map, size).y + artTop * SCALE * size;

/** Draws the selected boat bobbing on the waves in the middle of the level. */
export function createBargeDrawer({ images, paint }: WorldDrawerResources) {
  return (canvas: SkCanvas, now: number, { map, boat }: GameEntities) => {
    const sprite = images.get(BARGE_SHEETS[boat.config.sprite].source);

    if (!sprite) return;

    const rect = getBargeRect(map, boat.config.size);
    rect.y += Math.sin((now / BOB_PERIOD) * Math.PI * 2) * BOB_HEIGHT;

    canvas.drawImageRect(
      sprite.image,
      { x: 0, y: 0, width: sprite.image.width(), height: sprite.image.height() },
      rect,
      paint,
    );
  };
}
