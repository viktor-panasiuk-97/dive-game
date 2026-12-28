import type { WorldSheet } from '@engine/graphics/types';
import type { SpriteSource } from '@engine/ui/Sprite';

/** A sheet of equal frames. */
export type FrameSheet = WorldSheet & { cellWidth: number; cellHeight: number };

type FrameGrid = {
  frameWidth: number; // sheet px
  frameHeight?: number; // sheet px, square frames by default
  columns?: number;
  rows?: number;
  /** The largest width a frame is drawn at. */
  drawWidth: number; // world px
};

export const createSheet = (
  source: SpriteSource,
  { frameWidth, frameHeight = frameWidth, columns = 1, rows = 1, drawWidth }: FrameGrid,
): FrameSheet => ({
  ...source,
  width: frameWidth * columns,
  height: frameHeight * rows,
  cellWidth: frameWidth,
  cellHeight: frameHeight,
  maxScale: drawWidth / frameWidth,
});
