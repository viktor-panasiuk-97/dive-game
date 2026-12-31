import type { GameEntities } from '@/game/entities';
import { getSubmarineBox } from './getSubmarineBox';
import { overlapsGround } from './overlapsGround';

const REACH = 1; // world px

/** Whether the submarine rests on the ground or the level bottom. */
export function isOnBottom({ map, submarine }: Pick<GameEntities, 'map' | 'submarine'>) {
  const box = getSubmarineBox(submarine.pitch);
  const bottom = submarine.y + box.y - REACH;

  return bottom < 0 || overlapsGround(map, submarine.x + box.x, bottom, box.width, REACH);
}
