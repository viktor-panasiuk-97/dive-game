import { isPlainGround } from './isGround';

/**
 * The map with `char` randomly put in plain ground cells, `chance` of them; `random` returns 0 to 1.
 * `underSurface` leaves the top ground row as it is.
 */
export function placeInGround(
  map: readonly string[],
  { char, chance, underSurface }: { char: string; chance: number; underSurface?: boolean },
  random: () => number,
) {
  const surfaceRow = map.findIndex((row) => Array.from(row).some(isPlainGround));
  const firstRow = underSurface ? surfaceRow + 1 : 0;

  return map.map((row, rowIndex) =>
    Array.from(row, (cell) =>
      rowIndex >= firstRow && isPlainGround(cell) && random() < chance ? char : cell,
    ).join(''),
  );
}
