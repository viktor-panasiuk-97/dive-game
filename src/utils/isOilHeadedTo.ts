import type { OilDrop } from '@/game/entityTypes';

/** Whether a drop of oil is on its way to rest in the cell. */
export function isOilHeadedTo(drops: readonly OilDrop[], column: number, level: number) {
  for (let index = 0; index < drops.length; index++) {
    const { path } = drops[index];
    const end = path[path.length - 1];

    if (end.column === column && end.level === level) return true;
  }

  return false;
}
