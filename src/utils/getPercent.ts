/** Whole percent of `capacity`, rounded up so it is 0 only when `value` is. */
export function getPercent(value: number, capacity: number) {
  return Math.ceil((value * 100) / capacity);
}
