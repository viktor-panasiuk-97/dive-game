import { findAtCell } from '@/utils/findAtCell';
import { isGameOver } from '@/utils/isGameOver';
import { CELL_SIZE, type GameEntities, SUBMARINE_SIZE } from './entities';

/** Spends a dynamite from the boat and places it in the cell at the submarine's center, if it's free. */
export function mutatePlaceDynamite(entities: GameEntities) {
  const { boat, submarine } = entities;
  const count = boat.items.dynamite ?? 0;

  if (count <= 0 || isGameOver(entities)) return;

  const column = Math.floor((submarine.x + SUBMARINE_SIZE / 2) / CELL_SIZE);
  const level = Math.floor((submarine.y + SUBMARINE_SIZE / 2) / CELL_SIZE);

  if (findAtCell(entities.dynamites, column, level)) return;

  boat.items = { ...boat.items, dynamite: count - 1 };
  entities.dynamites.push({ column, level, elapsed: 0 });
}
