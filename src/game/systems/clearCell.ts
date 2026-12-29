import { OIL_SOURCE_CELLS } from '@/constants/oil';
import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities, OIL_DROP_INTERVAL } from '@/game/entities';
import { getCellChar } from '@/utils/getCellChar';
import { isGround } from '@/utils/isGround';

/** Chars whose sprites fade out. */
const FADING_CHARS: ReadonlySet<string> = new Set([LEVEL_CHARS.gasoline, LEVEL_CHARS.shownChest]);

function mutateSetChar(
  { map, charsInView, submarine }: GameEntities,
  column: number,
  row: number,
  char: string,
) {
  map[row] = map[row].slice(0, column) + char + map[row].slice(column + 1);
  charsInView.stale = true;
  submarine.noTurnRoom.pitch = null;
}

/**
 * Shows what is hidden in the ground cell. The ground itself looks the same, so only the layer of
 * the sprite is redrawn, once it has faded in.
 */
export function mutateRevealCell(
  entities: GameEntities,
  column: number,
  level: number,
  char: string,
) {
  mutateSetChar(entities, column, entities.map.length - 1 - level, char);
  entities.cellFades.push({ char, column, level, isAppearing: true, elapsed: 0 });
}

/** Changes the cell's char, queues its redraw and fades out its sprite. */
function mutateSetCell(entities: GameEntities, column: number, level: number, char: string) {
  const { map, dugCells, cellFades } = entities;
  const row = map.length - 1 - level;
  const previous = map[row][column];

  if (FADING_CHARS.has(previous)) {
    cellFades.push({ char: previous, column, level, isAppearing: false, elapsed: 0 });
  }

  mutateSetChar(entities, column, row, char);
  dugCells.push({ x: column * CELL_SIZE, y: level * CELL_SIZE });
  entities.oilUnsettled = true;
  entities.heapsSettled = false;
}

/**
 * Swaps water and oil. Only the oil's tiles differ between them, so the other layers are redrawn
 * just for a covered plant.
 */
export function mutateSetFluid(
  entities: GameEntities,
  column: number,
  level: number,
  char: string,
) {
  const row = entities.map.length - 1 - level;

  if (entities.map[row][column] === LEVEL_CHARS.plant) {
    mutateSetCell(entities, column, level, char);
  } else {
    mutateSetChar(entities, column, row, char);
    entities.oilChanges.push({ x: column * CELL_SIZE, y: level * CELL_SIZE });
  }

  if (char === LEVEL_CHARS.oil) entities.oilUnsettled = true;
}

/** The source lets its first drop out at once. */
function mutateStartSpill({ oilSpills, sounds }: GameEntities, column: number, level: number) {
  const [min, max] = OIL_SOURCE_CELLS;

  sounds.push('oilSpill');

  oilSpills.push({
    column,
    level,
    remaining: min + Math.floor(Math.random() * (max - min + 1)),
    elapsed: OIL_DROP_INTERVAL,
  });
}

/** Turns the cell into water, along with the plant on it. Broken ground bursts, an oil source spills. */
export function mutateClearCell(entities: GameEntities, column: number, level: number) {
  const { map, explosions } = entities;

  if (isGround(getCellChar(map, column, level))) {
    explosions.push({ column, level, kind: 'ground', elapsed: 0 });
  }

  if (getCellChar(map, column, level) === LEVEL_CHARS.oilSource) {
    mutateStartSpill(entities, column, level);
  }

  mutateSetCell(entities, column, level, LEVEL_CHARS.water);

  if (getCellChar(map, column, level + 1) === LEVEL_CHARS.plant) {
    mutateSetCell(entities, column, level + 1, LEVEL_CHARS.water);
  }
}
