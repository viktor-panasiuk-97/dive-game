import type { SkCanvas, SkImage, SkPaint } from '@shopify/react-native-skia';

import { CELL_SIZE } from '@/game/entities';

export const TILE_SIZE = 200; // sheet px
export const BLOCK_SIZE = CELL_SIZE * 8; // world px

type Rect = { x: number; y: number; width: number; height: number };

/** Draws `source` of the image as a tile with its top left corner at the canvas point. */
export function drawTile(
  canvas: SkCanvas,
  image: SkImage,
  source: Rect,
  left: number,
  top: number,
  paint: SkPaint,
  size: number = CELL_SIZE,
) {
  canvas.drawImageRect(image, source, { x: left, y: top, width: size, height: size }, paint);
}
