import type { SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';
import type { WorldSheet } from '@engine/graphics/types';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { SPRITE_SOURCES } from '@/game/spriteSources';

const SCALE = 1.68; // world px per sheet px
const WIDTH = 240; // sheet px
const HEIGHT = 200; // sheet px
const DRAFT_LINE = 175; // sheet px from the top, the hull below it is below the waterline
const WATERLINE_OFFSET = CELL_SIZE * 0.2; // world px below the top of the surface cell
const HULL_LENGTH = 232; // sheet px
const FUNNEL_TOP = 110; // sheet px from the top, nothing is drawn above it
const BOB_HEIGHT = 4; // world px
const BOB_PERIOD = 3000; // ms

export const BARGE_SHEET: WorldSheet = {
  ...SPRITE_SOURCES.objectsOreBarge,
  width: WIDTH,
  height: HEIGHT,
  maxScale: SCALE,
};

export const BARGE_LENGTH = HULL_LENGTH * SCALE; // world px

/** Canvas y of the top of the water surface cells in world coordinates. */
export const getSurfaceTop = (map: readonly string[]) =>
  (map.findIndex((row) => row.includes(LEVEL_CHARS.water)) - map.length) * CELL_SIZE;

/** Canvas y of the line the barge floats on. */
export const getWaterlineY = (map: readonly string[]) => getSurfaceTop(map) + WATERLINE_OFFSET;

/** Frame of the barge sprite in world coordinates. */
export const getBargeRect = (map: readonly string[]) => ({
  x: (map[0].length * CELL_SIZE - WIDTH * SCALE) / 2,
  y: getWaterlineY(map) - DRAFT_LINE * SCALE,
  width: WIDTH * SCALE,
  height: HEIGHT * SCALE,
});

/** World y of the highest drawn point of the barge. */
export const getBargeTop = (map: readonly string[]) => getBargeRect(map).y + FUNNEL_TOP * SCALE;

/** Draws the barge bobbing on the waves in the middle of the level. */
export function createBargeDrawer({ images, paint }: WorldDrawerResources) {
  return (canvas: SkCanvas, now: number, { map }: GameEntities) => {
    const sprite = images.get(BARGE_SHEET.source);

    if (!sprite) return;

    const rect = getBargeRect(map);
    rect.y += Math.sin((now / BOB_PERIOD) * Math.PI * 2) * BOB_HEIGHT;

    canvas.drawImageRect(
      sprite.image,
      { x: 0, y: 0, width: sprite.image.width(), height: sprite.image.height() },
      rect,
      paint,
    );
  };
}
