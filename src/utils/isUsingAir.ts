import type { GameEntities } from '@/game/entities';
import { getSurfaceY } from './getSurfaceY';

/** True while the submarine is below the water surface, away from the station. */
export const isUsingAir = ({ map, submarine, station }: GameEntities) =>
  !station && submarine.y < getSurfaceY(map);
