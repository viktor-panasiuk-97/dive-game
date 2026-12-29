import type { GameEntities } from '@/game/entities';
import { getSteering } from '@/utils/getSteering';

/** Turns the submarine to the side the pad points to, unless it points more up or down. */
export function mutateFacePad(entities: GameEntities) {
  const direction = getSteering(entities);

  if (direction.x !== 0 && Math.abs(direction.x) >= Math.abs(direction.y)) {
    entities.submarine.side = direction.x > 0 ? 1 : -1;
  }
}
