import type { VisibleArea } from '@engine/loop/visibleRange';

import { CELL_SIZE } from './entities';

const CHAR_CODES = 128; // map chars are ASCII
const MARGIN = 1; // cells around the view, for the art reaching out of its cell

/** How many cells of each map char are in or next to the view. */
export type CharsInView = {
  /** True when a cell has changed since the last count. */
  stale: boolean;
  firstColumn: number;
  endColumn: number;
  firstRow: number;
  endRow: number;
  counts: Uint16Array;
};

export const createCharsInView = (): CharsInView => ({
  stale: true,
  firstColumn: 0,
  endColumn: 0,
  firstRow: 0,
  endRow: 0,
  counts: new Uint16Array(CHAR_CODES),
});

/** Char codes of `chars`, for `hasCharsInView`. */
export const toCharCodes = (...chars: string[]): readonly number[] =>
  chars.map((char) => char.charCodeAt(0));

export function hasCharsInView({ counts }: CharsInView, codes: readonly number[]) {
  for (let index = 0; index < codes.length; index++) {
    if (counts[codes[index]] > 0) return true;
  }

  return false;
}

/** Counts the chars again, only when the view has reached other cells or a cell has changed. */
export function mutateUpdateCharsInView(
  state: CharsInView,
  map: readonly string[],
  { left, right, bottom, top }: VisibleArea,
) {
  const firstColumn = Math.max(0, Math.floor(left / CELL_SIZE) - MARGIN);
  const endColumn = Math.min(map[0].length, Math.ceil(right / CELL_SIZE) + MARGIN);
  const firstRow = Math.max(0, map.length - Math.ceil(top / CELL_SIZE) - MARGIN);
  const endRow = Math.min(map.length, map.length - Math.floor(bottom / CELL_SIZE) + MARGIN);

  if (
    !state.stale &&
    firstColumn === state.firstColumn &&
    endColumn === state.endColumn &&
    firstRow === state.firstRow &&
    endRow === state.endRow
  ) {
    return;
  }

  state.stale = false;
  state.firstColumn = firstColumn;
  state.endColumn = endColumn;
  state.firstRow = firstRow;
  state.endRow = endRow;
  state.counts.fill(0);

  for (let row = firstRow; row < endRow; row++) {
    for (let column = firstColumn; column < endColumn; column++) {
      state.counts[map[row].charCodeAt(column)]++;
    }
  }
}
