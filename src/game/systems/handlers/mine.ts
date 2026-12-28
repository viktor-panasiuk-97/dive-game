import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { RESOURCES } from '@/constants/resources';
import { getMinedAmount } from '@/utils/getMinedAmount';
import { getResource } from '@/utils/getResource';
import { getSubmarineBox } from '@/utils/getSubmarineBox';
import { isPlainGround } from '@/utils/isGround';
import { isMine } from '@/utils/isMine';
import { mutateClearCell } from '@/game/systems/clearCell';
import { mutateTakeDamage } from './damage';

const REACH = 1; // world px
const FLOATING_MINE_SIZE = 80; // world px
const FUSE_DURATION = 2000; // ms
const BLAST_RADIUS = 1; // cells around the mine
const BLAST_DAMAGE = 33; // health points

/** Turns a ground cell with a resource into water and a heap of it. */
function mutateDropHeap(entities: GameEntities, column: number, level: number) {
  const resource = getResource(entities.map[entities.map.length - 1 - level]?.[column]);

  if (!resource) return;

  const amount = getMinedAmount(RESOURCES[resource].regularNumberInTile, Math.random);

  entities.heaps.push({ column, y: level * CELL_SIZE, resource, amount });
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
  const armed = armedMines.findIndex((mine) => mine.column === column && mine.level === level);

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

/** Blows up the mines the submarine's solid part touches and the armed ones whose time is up. */
export const MineHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const { map, submarine, armedMines } = entities;
  const delta = clampFrameDelta(time.delta);
  const box = getSubmarineBox(submarine.pitch);
  const left = submarine.x + box.x - REACH;
  const right = submarine.x + box.x + box.width + REACH;
  const bottom = submarine.y + box.y - REACH;
  const top = submarine.y + box.y + box.height + REACH;
  const inset = (CELL_SIZE - FLOATING_MINE_SIZE) / 2;

  for (let level = Math.floor(bottom / CELL_SIZE); level * CELL_SIZE < top; level++) {
    for (let column = Math.floor(left / CELL_SIZE); column * CELL_SIZE < right; column++) {
      const char = map[map.length - 1 - level]?.[column];
      const isTouched =
        char === LEVEL_CHARS.groundMine ||
        (char === LEVEL_CHARS.mine &&
          left < (column + 1) * CELL_SIZE - inset &&
          right > column * CELL_SIZE + inset &&
          bottom < (level + 1) * CELL_SIZE - inset &&
          top > level * CELL_SIZE + inset);

      if (!isTouched) continue;

      mutateExplodeMine(entities, column, level);
    }
  }

  for (const mine of armedMines) mine.elapsed += delta;

  let expired;

  // A blast removes other armed mines too, so the list is searched again after each one.
  while ((expired = armedMines.find((mine) => mine.elapsed >= FUSE_DURATION))) {
    mutateExplodeMine(entities, expired.column, expired.level);
  }

  return entities;
};
