/** Kg mined from one cell: a whole number from min to max; `random` returns 0 to 1. */
export function getMinedAmount([min, max]: readonly [number, number], random: () => number) {
  return min + Math.floor(random() * (max - min + 1));
}
