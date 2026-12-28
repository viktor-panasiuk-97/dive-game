import { clamp } from '@engine/math/clamp';

import { isGround } from './isGround';

/**
 * Ground sheet tile of the grid corner (column, level from the bottom), picked by the four cells
 * around it: TL * 8 + TR * 4 + BL * 2 + BR. Cells past the map repeat the edge ones. `isFilled`
 * narrows which cells count.
 */
export function getGroundTileIndex(
  map: readonly string[],
  column: number,
  level: number,
  isFilled = (row: number, cellColumn: number) => isGround(map[row][cellColumn]),
) {
  const getCorner = (cellColumn: number, cellLevel: number) => {
    const row = clamp(map.length - 1 - cellLevel, 0, map.length - 1);
    const clampedColumn = clamp(cellColumn, 0, map[row].length - 1);

    return isFilled(row, clampedColumn) ? 1 : 0;
  };

  return (
    getCorner(column - 1, level) * 8 +
    getCorner(column, level) * 4 +
    getCorner(column - 1, level - 1) * 2 +
    getCorner(column, level - 1)
  );
}
