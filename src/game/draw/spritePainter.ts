import { FilterMode, MipmapMode, type SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';

import type { FrameSheet } from './sheet';

export type SpritePainter = ReturnType<typeof createSpritePainter>;

/** Draws single frames of the sheets; nothing is drawn while a sheet isn't decoded. */
export function createSpritePainter({ images, paint }: WorldDrawerResources) {
  // Reused by every sprite: Skia reads the rects during the call
  const source = { x: 0, y: 0, width: 0, height: 0 };
  const target = { x: 0, y: 0, width: 0, height: 0 };

  return (
    canvas: SkCanvas,
    sheet: FrameSheet,
    column: number,
    row: number,
    x: number,
    y: number,
    width: number,
    height: number,
    opacity = 1,
  ) => {
    const sprite = images.get(sheet.source);

    if (!sprite) return;

    source.width = sheet.cellWidth * sprite.scaleX;
    source.height = sheet.cellHeight * sprite.scaleY;
    source.x = column * source.width;
    source.y = row * source.height;
    target.x = x;
    target.y = y;
    target.width = width;
    target.height = height;

    if (opacity !== 1) paint.setAlphaf(opacity);
    canvas.drawImageRectOptions(
      sprite.image,
      source,
      target,
      FilterMode.Linear,
      MipmapMode.None,
      paint,
    );
    if (opacity !== 1) paint.setAlphaf(1);
  };
}
