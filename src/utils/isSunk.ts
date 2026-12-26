import type { GameEntities } from '@/game/entities';
import { getSubmarineBox } from './getSubmarineBox';
import { overlapsGround } from './overlapsGround';

const REACH = 1; // world px

/** True once the submarine has no gasoline and rests on the ground or the level bottom. */
export function isSunk({ map, submarine, gasoline }: GameEntities) {
  if (gasoline > 0) return false;

  const box = getSubmarineBox(submarine.pitch);
  const bottom = submarine.y + box.y - REACH;

  return bottom < 0 || overlapsGround(map, submarine.x + box.x, bottom, box.width, REACH);
}
