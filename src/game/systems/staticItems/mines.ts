import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import type { Cell } from '@/game/entityTypes';
import { mutateExplode } from '@/game/systems/explode';
import { findAtCell } from '@/utils/findAtCell';
import { getCellChar } from '@/utils/getCellChar';
import { isMine } from '@/utils/isMine';
import { createCellsAround } from './cells';
import { type Bounds, defineStaticItem } from './types';

const REACH = 1; // world px
const DANGER_DISTANCE = CELL_SIZE; // world px
const FLOATING_MINE_SIZE = 80; // world px
const FUSE_DURATION = 2000; // ms

const getNearbyCells = createCellsAround(DANGER_DISTANCE);

function findExpiredMine({ armedMines }: GameEntities) {
  for (let index = 0; index < armedMines.length; index++) {
    if (armedMines[index].elapsed >= FUSE_DURATION) return armedMines[index];
  }

  return null;
}

/** Whether the bounds are within `REACH` of the mine: a floating one is smaller than its cell. */
function isTouching(
  { map }: GameEntities,
  { left, right, bottom, top }: Bounds,
  { column, level }: Cell,
) {
  const isFloating = getCellChar(map, column, level) === LEVEL_CHARS.mine;
  const inset = (isFloating ? (CELL_SIZE - FLOATING_MINE_SIZE) / 2 : 0) - REACH;

  return (
    left < (column + 1) * CELL_SIZE - inset &&
    right > column * CELL_SIZE + inset &&
    bottom < (level + 1) * CELL_SIZE - inset &&
    top > level * CELL_SIZE + inset
  );
}

function isNear({ left, right, bottom, top }: Bounds, { column, level }: Cell) {
  const gapX = Math.max(column * CELL_SIZE - right, left - (column + 1) * CELL_SIZE, 0);
  const gapY = Math.max(level * CELL_SIZE - top, bottom - (level + 1) * CELL_SIZE, 0);

  return Math.hypot(gapX, gapY) < DANGER_DISTANCE;
}

/** Mines blow up when the submarine touches them; the ones it comes near are armed and blow up when their fuse runs out. */
export const MINES = defineStaticItem<Cell>({
  tick: (entities, delta) => {
    const { armedMines } = entities;

    for (let index = 0; index < armedMines.length; index++) armedMines[index].elapsed += delta;

    let expired;

    // A blast removes other armed mines too, so the list is searched again after each one.
    while ((expired = findExpiredMine(entities))) {
      mutateExplode(entities, expired.column, expired.level);
    }
  },
  getItems: (_entities, bounds) => getNearbyCells(bounds),
  isColliding: (entities, bounds, cell) => {
    const { column, level } = cell;

    if (!isMine(getCellChar(entities.map, column, level)) || !isNear(bounds, cell)) return false;

    return !findAtCell(entities.armedMines, column, level) || isTouching(entities, bounds, cell);
  },
  onCollide: (entities, cell, bounds) => {
    const { column, level } = cell;

    if (isTouching(entities, bounds, cell)) mutateExplode(entities, column, level);
    else entities.armedMines.push({ column, level, elapsed: 0 });
  },
});
