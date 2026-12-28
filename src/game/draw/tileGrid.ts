import type { SkCanvas } from '@shopify/react-native-skia';

import { createBlockPictureLayer } from '@engine/graphics/blockPictureLayer';
import type { VisibleArea } from '@engine/loop/visibleRange';

import { CELL_SIZE, type GameEntities } from '@/game/entities';

export const TILE_SIZE = 200; // sheet px
export const BLOCK_SIZE = CELL_SIZE * 8; // world px

/** A static layer of the level tiles, cached in square blocks. */
export const createTileLayer = (
  record: (canvas: SkCanvas, block: VisibleArea, entities: GameEntities) => void,
  overhang?: number,
) =>
  createBlockPictureLayer<GameEntities>({
    blockWidth: BLOCK_SIZE,
    blockHeight: BLOCK_SIZE,
    overhang,
    record,
  });

/** Visits the cells of the block in a grid of `columns` × `levels`, from the bottom left. */
export function forEachBlockCell(
  block: VisibleArea,
  columns: number,
  levels: number,
  visit: (column: number, level: number) => void,
) {
  const firstColumn = Math.max(0, block.left / CELL_SIZE);
  const lastColumn = Math.min(columns, block.right / CELL_SIZE);
  const firstLevel = Math.max(0, block.bottom / CELL_SIZE);
  const lastLevel = Math.min(levels, block.top / CELL_SIZE);

  for (let level = firstLevel; level < lastLevel; level++) {
    for (let column = firstColumn; column < lastColumn; column++) visit(column, level);
  }
}
