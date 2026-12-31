import type { GameEntities } from '@/game/entities';
import { isOnBottom } from './isOnBottom';

const RELEASE_AIR_WINDOW = 5000; // ms

/**
 * True once the submarine has no gasoline and rests on the ground or the level bottom. While it has
 * air to release, it gets a few seconds there first.
 */
export function isSunk(entities: GameEntities) {
  const { gasoline, air, airBlowTime, strandedTime } = entities;

  if (gasoline > 0 || airBlowTime > 0) return false;
  if (air > 0 && strandedTime < RELEASE_AIR_WINDOW) return false;

  return isOnBottom(entities);
}
