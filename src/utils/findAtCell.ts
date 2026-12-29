/** The first item of the list in the cell, or null. */
export function findAtCell<Item extends { column: number; level: number }>(
  items: readonly Item[],
  column: number,
  level: number,
) {
  for (let index = 0; index < items.length; index++) {
    const item = items[index];

    if (item.column === column && item.level === level) return item;
  }

  return null;
}
