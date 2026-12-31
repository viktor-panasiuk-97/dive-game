import type { SkCanvas, SkPaint } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';

import { createAtlasBatch, getFrameRect } from './atlasBatch';
import type { FrameSheet } from './sheet';

/** An atlas batch per sheet, drawn in the order of `sheets`. */
export function createSheetBatches(
  { images }: WorldDrawerResources,
  sheets: readonly FrameSheet[],
) {
  const batches = sheets.map(() => createAtlasBatch());

  return {
    /** Queues the frame of the sheet, `width` world px wide, with its top left corner at the canvas point, rotated by `angle` radians around its center. */
    add: (
      sheet: FrameSheet,
      frame: number,
      left: number,
      top: number,
      width: number,
      angle?: number,
    ) => {
      const sprite = images.get(sheet.source);

      if (!sprite) return;

      const columns = sheet.width / sheet.cellWidth;
      const rows = sheet.height / sheet.cellHeight;

      batches[sheets.indexOf(sheet)].add(
        getFrameRect(sprite.image, frame, columns, rows),
        left,
        top,
        width,
        angle,
      );
    },
    draw: (canvas: SkCanvas, paint: SkPaint) => {
      for (let index = 0; index < sheets.length; index++) {
        const sprite = images.get(sheets[index].source);

        if (sprite) batches[index].draw(canvas, sprite.image, paint);
      }
    },
  };
}
