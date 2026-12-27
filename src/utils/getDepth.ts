import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { getSurfaceY } from './getSurfaceY';

export const CELL_DEPTH = 5; // m

/** Whole meters of the submarine below the water surface, one map cell being `CELL_DEPTH`. */
export const getDepth = ({ map, submarine }: GameEntities) =>
  Math.max(0, Math.floor(((getSurfaceY(map) - submarine.y) / CELL_SIZE) * CELL_DEPTH));
