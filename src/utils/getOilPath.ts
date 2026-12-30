import { LEVEL_CHARS } from '@/game/chars';
import type { Cell, OilDrop } from '@/game/entityTypes';
import { isOilHeadedTo } from './isOilHeadedTo';

const WATER = LEVEL_CHARS.water.charCodeAt(0);
const PLANT = LEVEL_CHARS.plant.charCodeAt(0);
const OIL = LEVEL_CHARS.oil.charCodeAt(0);

// Search buffers, reused so a search allocates only its result. Cells are row * width + column.
let queue = new Int32Array(0);
/** The cell each one was reached from. */
let parents = new Int32Array(0);
/** Steps from the source. */
let distances = new Int32Array(0);
/** The number of the last search that reached the cell. */
let visits = new Uint32Array(0);
let search = 0;
let queueLength = 0;

/** Queues the cell if it's water, a plant the oil covers or oil, and not reached yet. */
function mutateVisit(map: readonly string[], column: number, row: number, from: number) {
  if (row < 0 || row >= map.length || column < 0 || column >= map[0].length) return;

  const cell = row * map[0].length + column;

  if (visits[cell] === search) return;

  const code = map[row].charCodeAt(column);

  if (code !== WATER && code !== PLANT && code !== OIL) return;

  visits[cell] = search;
  parents[cell] = from;
  distances[cell] = from < 0 ? 0 : distances[from] + 1;
  queue[queueLength++] = cell;
}

/**
 * Goes through the cells the oil can get to, the closest first, and returns the one to rest in, or
 * -1. Floating takes the highest free cell, the closest to the source's column; otherwise the oil
 * goes down too and takes the first free one.
 */
function findRest(
  map: readonly string[],
  surfaceRow: number,
  source: Cell,
  drops: readonly OilDrop[],
  isFloating: boolean,
) {
  const width = map[0].length;
  const sourceRow = map.length - 1 - source.level;
  let best = -1;
  let bestRow = Infinity;
  let bestAside = Infinity;

  search++;
  queueLength = 0;
  mutateVisit(map, source.column, sourceRow, -1);

  // The queue grows while it's read.
  for (let index = 0; index < queueLength; index++) {
    const cell = queue[index];
    const column = cell % width;
    const row = (cell - column) / width;
    const code = map[row].charCodeAt(column);

    // Nothing farther can be higher than the surface or closer to the source's column.
    if (bestRow === surfaceRow && distances[cell] > sourceRow - surfaceRow + bestAside) break;

    if ((code === WATER || code === PLANT) && !isOilHeadedTo(drops, column, map.length - 1 - row)) {
      if (!isFloating) return cell;

      const aside = Math.abs(column - source.column);

      if (row < bestRow || (row === bestRow && aside < bestAside)) {
        best = cell;
        bestRow = row;
        bestAside = aside;
      }
    }

    mutateVisit(map, column, row - 1, cell);
    mutateVisit(map, column - 1, row, cell);
    mutateVisit(map, column + 1, row, cell);
    if (!isFloating) mutateVisit(map, column, row + 1, cell);
  }

  return best;
}

/**
 * The way of a drop of oil from `source` to where it comes to rest: up and aside to the highest
 * free cell, or down when there is no room for that. The `drops` on the way keep their cells.
 * Null if there is no room at all.
 */
export function getOilPath(
  map: readonly string[],
  surfaceRow: number,
  source: Cell,
  drops: readonly OilDrop[],
) {
  const width = map[0].length;
  const size = width * map.length;

  if (visits.length < size) {
    queue = new Int32Array(size);
    parents = new Int32Array(size);
    distances = new Int32Array(size);
    visits = new Uint32Array(size);
  }

  let rest = findRest(map, surfaceRow, source, drops, true);

  if (rest < 0) rest = findRest(map, surfaceRow, source, drops, false);
  if (rest < 0) return null;

  const path: Cell[] = [];

  for (let cell = rest; cell >= 0; cell = parents[cell]) {
    const column = cell % width;

    path.push({ column, level: map.length - 1 - (cell - column) / width });
  }

  return path.reverse();
}
