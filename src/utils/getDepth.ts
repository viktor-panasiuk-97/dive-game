import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { getSurfaceY } from './getSurfaceY';

export const CELL_DEPTH = 5; // m

/** Whole meters of the height `y` (world px) below the water surface, one map cell being `CELL_DEPTH`. */
export const getDepthAt = (surface: Pick<GameEntities, 'map' | 'surfaceRow'>, y: number) =>
  Math.max(0, Math.floor(((getSurfaceY(surface) - y) / CELL_SIZE) * CELL_DEPTH));

/** Depth of the submarine. */
export const getDepth = (entities: GameEntities) => getDepthAt(entities, entities.submarine.y);
