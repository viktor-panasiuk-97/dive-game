import { LEVEL_CHARS } from '@/game/chars';
import { MAX_HILL } from './addRelief';
import { CELL_DEPTH } from './getDepth';
import { isPlainGround } from './isGround';

/**
 * Depth on the depth meter's scale from which a resource can appear in a dive on the level map:
 * `minDepth` cells below the top of the highest possible hill.
 */
export function getResourceDepth(map: readonly string[], minDepth: number) {
  const waterRow = map.findIndex((row) => row.includes(LEVEL_CHARS.water));
  const seabedRow = map.findIndex((row) => Array.from(row).some(isPlainGround));

  return (seabedRow - MAX_HILL - waterRow + minDepth) * CELL_DEPTH;
}
