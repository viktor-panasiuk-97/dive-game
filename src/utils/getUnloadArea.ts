import { getBargeLength, getSurfaceTop } from '@/game/draw/barge';
import { CELL_SIZE } from '@/game/entities';

const WIDTH_TO_LENGTH = 1.1;
const HEIGHT = getBargeLength(1) / 2 - 50; // world px
const TOP_OFFSET = 25; // world px below the top of the surface cell

/** Area under the barge in world coordinates with canvas y (down, 0 at the level bottom). */
export function getUnloadArea(map: readonly string[], size: number) {
  const width = getBargeLength(size) * WIDTH_TO_LENGTH;

  return {
    x: (map[0].length * CELL_SIZE - width) / 2,
    y: getSurfaceTop(map) + TOP_OFFSET,
    width,
    height: HEIGHT,
  };
}
