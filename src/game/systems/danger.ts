import type { GameSystem } from '@engine/loop/types';

import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { getSubmarineBox } from '@/utils/getSubmarineBox';
import { isMine } from '@/utils/isMine';

const DANGER_DISTANCE = CELL_SIZE; // world px

/** Arms the mines near the submarine and raises the danger flag while any is armed. */
export const DangerHandler: GameSystem<GameEntities> = (entities) => {
  const { map, submarine, armedMines } = entities;
  const box = getSubmarineBox(submarine.pitch);
  const left = submarine.x + box.x;
  const right = left + box.width;
  const bottom = submarine.y + box.y;
  const top = bottom + box.height;
  const firstLevel = Math.floor((bottom - DANGER_DISTANCE) / CELL_SIZE);
  const firstColumn = Math.floor((left - DANGER_DISTANCE) / CELL_SIZE);

  for (let level = firstLevel; level * CELL_SIZE < top + DANGER_DISTANCE; level++) {
    for (let column = firstColumn; column * CELL_SIZE < right + DANGER_DISTANCE; column++) {
      if (!isMine(map[map.length - 1 - level]?.[column])) continue;

      const gapX = Math.max(column * CELL_SIZE - right, left - (column + 1) * CELL_SIZE, 0);
      const gapY = Math.max(level * CELL_SIZE - top, bottom - (level + 1) * CELL_SIZE, 0);

      if (Math.hypot(gapX, gapY) >= DANGER_DISTANCE) continue;
      if (armedMines.some((mine) => mine.column === column && mine.level === level)) continue;

      armedMines.push({ column, level, elapsed: 0 });
    }
  }

  entities.danger = armedMines.length > 0;

  return entities;
};
