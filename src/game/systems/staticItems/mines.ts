import { RESOURCES } from '@/constants/resources';
import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { mutateAddHeap } from '@/game/heapGrid';
import { mutateClearCell } from '@/game/systems/clearCell';
import { mutateTakeDamage } from '@/game/systems/handlers/damage';
import { getMinedAmount } from '@/utils/getMinedAmount';
import { getResource } from '@/utils/getResource';
import { getSubmarineBox } from '@/utils/getSubmarineBox';
import { isPlainGround } from '@/utils/isGround';
import { isMine } from '@/utils/isMine';
import { type Cell, createCellsAround } from './cells';
import { defineStaticItem } from './types';

const REACH = 1; // world px
const DANGER_DISTANCE = CELL_SIZE; // world px
const FLOATING_MINE_SIZE = 80; // world px
const FUSE_DURATION = 2000; // ms
const BLAST_RADIUS = 1; // cells around the mine
const BLAST_DAMAGE = 33; // health points

const getTouchedCells = createCellsAround(REACH);
const getNearbyCells = createCellsAround(DANGER_DISTANCE);

const getChar = ({ map }: GameEntities, { column, level }: Cell) =>
  map[map.length - 1 - level]?.[column];

function findArmedIndex({ armedMines }: GameEntities, column: number, level: number) {
  for (let index = 0; index < armedMines.length; index++) {
    const mine = armedMines[index];

    if (mine.column === column && mine.level === level) return index;
  }

  return -1;
}

function findExpiredMine({ armedMines }: GameEntities) {
  for (let index = 0; index < armedMines.length; index++) {
    if (armedMines[index].elapsed >= FUSE_DURATION) return armedMines[index];
  }

  return null;
}

/** Turns a ground cell with a resource into water and a heap of it. */
function mutateDropHeap(entities: GameEntities, column: number, level: number) {
  const resource = getResource(entities.map[entities.map.length - 1 - level]?.[column]);

  if (!resource) return;

  const amount = getMinedAmount(RESOURCES[resource].regularNumberInTile, Math.random);

  mutateAddHeap(entities, {
    column,
    y: level * CELL_SIZE,
    row: level,
    resource,
    amount,
    elapsed: 0,
  });
  mutateClearCell(entities, column, level);
}

/** Takes health if the submarine's solid part is in the blast area around the cell. */
function mutateDamageSubmarine(entities: GameEntities, column: number, level: number) {
  const { submarine } = entities;
  const box = getSubmarineBox(submarine.pitch);
  const x = submarine.x + box.x;
  const y = submarine.y + box.y;
  const isHit =
    x < (column + BLAST_RADIUS + 1) * CELL_SIZE &&
    x + box.width > (column - BLAST_RADIUS) * CELL_SIZE &&
    y < (level + BLAST_RADIUS + 1) * CELL_SIZE &&
    y + box.height > (level - BLAST_RADIUS) * CELL_SIZE;

  if (isHit) mutateTakeDamage(entities, BLAST_DAMAGE);
}

/** Blows up the mine, sets off the mines around it and destroys the ground there, dropping its resources. */
function mutateExplodeMine(entities: GameEntities, column: number, level: number) {
  const { map, armedMines } = entities;
  const armed = findArmedIndex(entities, column, level);

  if (armed >= 0) armedMines.splice(armed, 1);

  entities.explosions.push({ column, level, kind: 'mine', elapsed: 0 });
  entities.sounds.push('mineExplosion');
  mutateClearCell(entities, column, level);
  mutateDamageSubmarine(entities, column, level);

  for (let y = level - BLAST_RADIUS; y <= level + BLAST_RADIUS; y++) {
    for (let x = column - BLAST_RADIUS; x <= column + BLAST_RADIUS; x++) {
      const char = map[map.length - 1 - y]?.[x];

      if (isMine(char)) mutateExplodeMine(entities, x, y);
      else if (
        isPlainGround(char) ||
        char === LEVEL_CHARS.gasoline ||
        char === LEVEL_CHARS.chest ||
        char === LEVEL_CHARS.shownChest
      )
        mutateClearCell(entities, x, y);
      else mutateDropHeap(entities, x, y);
    }
  }
}

/** Mines blow up when the submarine touches them. */
export const TOUCHED_MINES = defineStaticItem<Cell>({
  getItems: (_entities, bounds) => getTouchedCells(bounds),
  isColliding: (entities, { left, right, bottom, top }, cell) => {
    const char = getChar(entities, cell);

    if (char === LEVEL_CHARS.groundMine) return true;
    if (char !== LEVEL_CHARS.mine) return false;

    const inset = (CELL_SIZE - FLOATING_MINE_SIZE) / 2 - REACH;
    const { column, level } = cell;

    return (
      left < (column + 1) * CELL_SIZE - inset &&
      right > column * CELL_SIZE + inset &&
      bottom < (level + 1) * CELL_SIZE - inset &&
      top > level * CELL_SIZE + inset
    );
  },
  onCollide: (entities, { column, level }) => mutateExplodeMine(entities, column, level),
});

/** Mines the submarine comes near are armed and blow up when their fuse runs out. */
export const NEARBY_MINES = defineStaticItem<Cell>({
  tick: (entities, delta) => {
    const { armedMines } = entities;

    for (let index = 0; index < armedMines.length; index++) armedMines[index].elapsed += delta;

    let expired;

    // A blast removes other armed mines too, so the list is searched again after each one.
    while ((expired = findExpiredMine(entities))) {
      mutateExplodeMine(entities, expired.column, expired.level);
    }
  },
  getItems: (_entities, bounds) => getNearbyCells(bounds),
  isColliding: (entities, { left, right, bottom, top }, cell) => {
    const { column, level } = cell;

    if (!isMine(getChar(entities, cell)) || findArmedIndex(entities, column, level) >= 0) {
      return false;
    }

    const gapX = Math.max(column * CELL_SIZE - right, left - (column + 1) * CELL_SIZE, 0);
    const gapY = Math.max(level * CELL_SIZE - top, bottom - (level + 1) * CELL_SIZE, 0);

    return Math.hypot(gapX, gapY) < DANGER_DISTANCE;
  },
  onCollide: (entities, { column, level }) =>
    entities.armedMines.push({ column, level, elapsed: 0 }),
  after: (entities) => {
    entities.danger = entities.armedMines.length > 0;
  },
});
