import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';

function mutateSetWater({ map, dugCells }: GameEntities, column: number, level: number) {
  const row = map.length - 1 - level;

  map[row] = map[row].slice(0, column) + LEVEL_CHARS.water + map[row].slice(column + 1);
  dugCells.push({ x: column * CELL_SIZE, y: level * CELL_SIZE });
}

/** Turns the cell into water, along with the plant on it. */
export function mutateClearCell(entities: GameEntities, column: number, level: number) {
  const { map } = entities;

  mutateSetWater(entities, column, level);

  if (map[map.length - 2 - level]?.[column] === LEVEL_CHARS.plant) {
    mutateSetWater(entities, column, level + 1);
  }
}
