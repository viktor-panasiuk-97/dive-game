import { isRectVisible, type VisibleArea } from '@engine/loop/visibleRange';

type CanvasRect = { x: number; y: number; width: number; height: number };

/** Whether the rectangle (world px, y down), grown by `margin` on each side, is in the view (y up). */
export const isCanvasRectVisible = (
  view: VisibleArea,
  { x, y, width, height }: CanvasRect,
  margin: number,
) => isRectVisible(view, x - margin, -(y + height) - margin, x + width + margin, -y + margin);
