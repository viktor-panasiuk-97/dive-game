/** Plant type and size index of the cell: random looking, but the same every time. */
export function getPlantVariant(column: number, level: number, types: number, sizes: number) {
  const hash = Math.imul(Math.imul(column, 73856093) ^ Math.imul(level, 19349663), 0x45d9f3b);
  const value = (hash ^ (hash >>> 16)) >>> 0;

  return { type: value % types, size: Math.floor(value / types) % sizes };
}
