/** Map char of the cell (level from the bottom), undefined outside the map. */
export const getCellChar = (map: readonly string[], column: number, level: number) =>
  map[map.length - 1 - level]?.[column];
