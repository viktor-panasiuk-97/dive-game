import type { GameSystem } from '@engine/loop/types';

import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { getSubmarineBox } from '@/utils/getSubmarineBox';
import { isSunk } from '@/utils/isSunk';

/** Blows the submarine up once it has sunk for good. */
export const WreckHandler: GameSystem<GameEntities> = (entities) => {
  if (entities.wrecked || !isSunk(entities)) return entities;

  const { x, y, pitch } = entities.submarine;
  const box = getSubmarineBox(pitch);

  entities.wrecked = true;
  entities.explosions.push({
    column: (x + box.x + box.width / 2) / CELL_SIZE - 0.5,
    level: (y + box.y + box.height / 2) / CELL_SIZE - 0.5,
    kind: 'mine',
    elapsed: 0,
  });
  entities.sounds.push('mineExplosion');

  return entities;
};
