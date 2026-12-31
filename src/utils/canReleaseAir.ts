import type { GameEntities } from '@/game/entities';
import { isGameOver } from './isGameOver';

/** Whether the submarine is out of gasoline and still has air to push itself up with. */
export const canReleaseAir = (entities: GameEntities) =>
  entities.gasoline <= 0 && entities.air > 0 && !isGameOver(entities);
