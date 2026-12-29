import type { Pitch } from '@/game/entityTypes';
import { getSubmarineBox } from './getSubmarineBox';
import { overlapsGround } from './overlapsGround';

/** Whether the submarine's solid part would cover ground with its frame at the position (world px). */
export function isSubmarineBlocked(map: readonly string[], x: number, y: number, pitch: Pitch) {
  const box = getSubmarineBox(pitch);

  return overlapsGround(map, x + box.x, y + box.y, box.width, box.height);
}
