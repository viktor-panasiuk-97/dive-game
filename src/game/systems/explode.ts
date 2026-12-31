import { type Resource, RESOURCES } from '@/constants/resources';
import { CELL_SIZE, DYNAMITE_FUSE_DURATION, type GameEntities } from '@/game/entities';
import { mutateAddHeap } from '@/game/heapGrid';
import { findAtCell } from '@/utils/findAtCell';
import { getCellChar } from '@/utils/getCellChar';
import { getMinedAmount } from '@/utils/getMinedAmount';
import { getResource } from '@/utils/getResource';
import { getSubmarineBox } from '@/utils/getSubmarineBox';
import { isGround } from '@/utils/isGround';
import { isMine } from '@/utils/isMine';
import { isRock } from '@/utils/isRock';
import { mutateClearCell } from './clearCell';
import { mutateTakeDamage } from './handlers/damage';

const BLAST_RADIUS = 1; // cells around the center
const BLAST_DAMAGE = 33; // health points

/** Turns a ground cell with a resource into water and a heap of it. */
function mutateDropHeap(entities: GameEntities, resource: Resource, column: number, level: number) {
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

/** Burns out the fuses of the dynamite around the cell, so it blows up on this or the next tick. */
function mutateSetOffDynamite({ dynamites }: GameEntities, column: number, level: number) {
  for (let index = 0; index < dynamites.length; index++) {
    const dynamite = dynamites[index];
    const isInBlast =
      Math.abs(dynamite.column - column) <= BLAST_RADIUS &&
      Math.abs(dynamite.level - level) <= BLAST_RADIUS;

    if (isInBlast) dynamite.elapsed = DYNAMITE_FUSE_DURATION;
  }
}

/** Blows up the cell, sets off the mines and dynamite around it and destroys the ground there, dropping its resources. */
export function mutateExplode(entities: GameEntities, column: number, level: number) {
  const { map, armedMines } = entities;
  const armed = findAtCell(armedMines, column, level);

  if (armed) armedMines.splice(armedMines.indexOf(armed), 1);

  entities.explosions.push({ column, level, kind: 'mine', elapsed: 0 });
  entities.sounds.push('mineExplosion');
  mutateClearCell(entities, column, level);
  mutateDamageSubmarine(entities, column, level);
  mutateSetOffDynamite(entities, column, level);

  for (let y = level - BLAST_RADIUS; y <= level + BLAST_RADIUS; y++) {
    for (let x = column - BLAST_RADIUS; x <= column + BLAST_RADIUS; x++) {
      const char = getCellChar(map, x, y);
      const resource = getResource(char);

      if (isMine(char)) mutateExplode(entities, x, y);
      else if (resource) mutateDropHeap(entities, resource, x, y);
      else if (isGround(char) && !isRock(char)) mutateClearCell(entities, x, y);
    }
  }
}
