import type { SkCanvas, SkImage, SkPaint } from '@shopify/react-native-skia';

import { CELL_SIZE } from '@/game/entities';

export const TILE_SIZE = 200; // sheet px
export const BLOCK_SIZE = CELL_SIZE * 8; // world px
export const TILE_OVERLAP = 2; // world px
const TILE_DRAW_SIZE = CELL_SIZE + TILE_OVERLAP; // world px

type Rect = { x: number; y: number; width: number; height: number };

/** Draws `source` of the image as a cell sized tile with its top left corner at the canvas point. */
export function drawTile(
  canvas: SkCanvas,
  image: SkImage,
  source: Rect,
  left: number,
  top: number,
  paint: SkPaint,
) {
  canvas.drawImageRect(
    image,
    source,
    { x: left, y: top, width: TILE_DRAW_SIZE, height: TILE_DRAW_SIZE },
    paint,
  );
}
