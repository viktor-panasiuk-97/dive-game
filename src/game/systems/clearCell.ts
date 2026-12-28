import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { isGround } from '@/utils/isGround';

/** Changes the cell's char and queues its redraw. */
export function mutateSetCell(entities: GameEntities, column: number, level: number, char: string) {
  const { map, dugCells } = entities;
  const row = map.length - 1 - level;

  map[row] = map[row].slice(0, column) + char + map[row].slice(column + 1);
  dugCells.push({ x: column * CELL_SIZE, y: level * CELL_SIZE });
  entities.heapsSettled = false;
}

/** Turns the cell into water, along with the plant on it. Broken ground bursts. */
export function mutateClearCell(entities: GameEntities, column: number, level: number) {
  const { map, explosions } = entities;

  if (isGround(map[map.length - 1 - level]?.[column])) {
    explosions.push({ column, level, kind: 'ground', elapsed: 0 });
  }

  mutateSetCell(entities, column, level, LEVEL_CHARS.water);

  if (map[map.length - 2 - level]?.[column] === LEVEL_CHARS.plant) {
    mutateSetCell(entities, column, level + 1, LEVEL_CHARS.water);
  }
}
