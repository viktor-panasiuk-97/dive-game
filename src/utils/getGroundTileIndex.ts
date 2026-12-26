import { LEVEL_CHARS } from '@/game/chars';

/**
 * Ground sheet tile of the grid corner (column, level from the bottom), picked by the four cells
 * around it: TL * 8 + TR * 4 + BL * 2 + BR. Cells past the map repeat the edge ones.
 */
export function getGroundTileIndex(map: readonly string[], column: number, level: number) {
  const isGround = (cellColumn: number, cellLevel: number) => {
    const row = Math.min(Math.max(map.length - 1 - cellLevel, 0), map.length - 1);
    const clampedColumn = Math.min(Math.max(cellColumn, 0), map[row].length - 1);

    return map[row][clampedColumn] === LEVEL_CHARS.ground ? 1 : 0;
  };

  return (
    isGround(column - 1, level) * 8 +
    isGround(column, level) * 4 +
    isGround(column - 1, level - 1) * 2 +
    isGround(column, level - 1)
  );
}
