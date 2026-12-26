import { BARGE_LENGTH, getSurfaceTop } from '@/game/draw/barge';
import { CELL_SIZE } from '@/game/entities';

const WIDTH = BARGE_LENGTH * 1.1; // world px
const HEIGHT = BARGE_LENGTH / 2 - 50; // world px
const TOP_OFFSET = 25; // world px below the top of the surface cell

/** Area under the barge in world coordinates with canvas y (down, 0 at the level bottom). */
export function getUnloadArea(map: readonly string[]) {
  return {
    x: (map[0].length * CELL_SIZE - WIDTH) / 2,
    y: getSurfaceTop(map) + TOP_OFFSET,
    width: WIDTH,
    height: HEIGHT,
  };
}
