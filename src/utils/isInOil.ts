import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities, SUBMARINE_SIZE } from '@/game/entities';
import { getCellChar } from './getCellChar';

/** Whether the middle of the submarine is in spilled oil. */
export function isInOil({ map, submarine }: Pick<GameEntities, 'map' | 'submarine'>) {
  const half = SUBMARINE_SIZE / 2;
  const column = Math.floor((submarine.x + half) / CELL_SIZE);
  const level = Math.floor((submarine.y + half) / CELL_SIZE);

  return getCellChar(map, column, level) === LEVEL_CHARS.oil;
}
