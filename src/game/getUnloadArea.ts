import { getBargeLength, getSurfaceTop } from './draw/barge';
import { CELL_SIZE, type GameEntities } from './entities';

const WIDTH_TO_LENGTH = 1.1;
const HEIGHT = getBargeLength(1) / 2 - 50; // world px
const TOP_OFFSET = 25; // world px below the top of the surface cell

const area = { x: 0, y: 0, width: 0, height: HEIGHT };

/** Area under the barge in world coordinates with canvas y (down, 0 at the level bottom). The returned object is reused by the next call. */
export function getUnloadArea(surface: Pick<GameEntities, 'map' | 'surfaceRow'>, size: number) {
  const width = getBargeLength(size) * WIDTH_TO_LENGTH;

  area.x = (surface.map[0].length * CELL_SIZE - width) / 2;
  area.y = getSurfaceTop(surface) + TOP_OFFSET;
  area.width = width;

  return area;
}
