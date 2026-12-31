import { LEVEL_CHARS } from '@/game/chars';
import type { Cell, OilDrop } from '@/game/entityTypes';
import { isOilHeadedTo } from './isOilHeadedTo';

const WATER = LEVEL_CHARS.water.charCodeAt(0);
const PLANT = LEVEL_CHARS.plant.charCodeAt(0);
const DECOR = LEVEL_CHARS.decor.charCodeAt(0);
const DECOR_RIGHT = LEVEL_CHARS.decorRight.charCodeAt(0);
const OIL = LEVEL_CHARS.oil.charCodeAt(0);

// Search buffers, reused so a search allocates little. Cells are row * width + column.
let queue = new Int32Array(0);
/** The cell each one was reached from. */
let parents = new Int32Array(0);
/** The number of the last search that reached the cell. */
let visits = new Uint32Array(0);
let search = 0;
let queueLength = 0;

/** Queues the cell if it's water, a plant or decor the oil covers or oil, and not reached yet. */
function mutateVisit(map: readonly string[], column: number, row: number, from: number) {
  if (row < 0 || row >= map.length || column < 0 || column >= map[0].length) return;

  const cell = row * map[0].length + column;

  if (visits[cell] === search) return;

  const code = map[row].charCodeAt(column);

  const isOpen = code === WATER || code === OIL;

  if (!isOpen && code !== PLANT && code !== DECOR && code !== DECOR_RIGHT) return;

  visits[cell] = search;
  parents[cell] = from;
  queue[queueLength++] = cell;
}

/**
 * The way of a drop of oil from `source` to a random free cell next to the oil around it: the
 * source's own cell while it's free. The cells the `drops` are headed to count as oil. Null if
 * there is no room.
 */
export function getOilPath(
  map: readonly string[],
  source: Cell,
  drops: readonly OilDrop[],
  random = Math.random,
) {
  const width = map[0].length;
  const size = width * map.length;

  if (visits.length < size) {
    queue = new Int32Array(size);
    parents = new Int32Array(size);
    visits = new Uint32Array(size);
  }

  const free: number[] = [];

  search++;
  queueLength = 0;
  mutateVisit(map, source.column, map.length - 1 - source.level, -1);

  // The queue grows while it's read.
  for (let index = 0; index < queueLength; index++) {
    const cell = queue[index];
    const column = cell % width;
    const row = (cell - column) / width;

    if (
      map[row].charCodeAt(column) !== OIL &&
      !isOilHeadedTo(drops, column, map.length - 1 - row)
    ) {
      free.push(cell);
      // The oil spreads on only from the cells it has taken.
      continue;
    }

    mutateVisit(map, column, row - 1, cell);
    mutateVisit(map, column - 1, row, cell);
    mutateVisit(map, column + 1, row, cell);
    mutateVisit(map, column, row + 1, cell);
  }

  if (free.length === 0) return null;

  const path: Cell[] = [];

  for (let cell = free[Math.floor(random() * free.length)]; cell >= 0; cell = parents[cell]) {
    const column = cell % width;

    path.push({ column, level: map.length - 1 - (cell - column) / width });
  }

  return path.reverse();
}
