import type { GameSystem } from '@engine/loop/types';

import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { getSubmarineBox } from '@/utils/getSubmarineBox';
import { mutateClearCell } from './clearCell';

const REACH = 1; // world px
const FLOATING_MINE_SIZE = 80; // world px

/** Blows up the mines the submarine's solid part touches. */
export const MineHandler: GameSystem<GameEntities> = (entities) => {
  const { map, submarine } = entities;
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

      entities.booms.push({ column, level, kind: 'mine', elapsed: 0 });
      entities.sounds.push('mineExplosion');
      mutateClearCell(entities, column, level);
    }
  }

  return entities;
};
