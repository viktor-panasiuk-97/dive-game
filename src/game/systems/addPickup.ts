import type { Resource } from '@/constants/resources';
import type { GameEntities } from '@/game/entities';

/** Queues the popup of something just taken and its sound. */
export function mutateAddPickup(
  entities: GameEntities,
  resource: Resource | 'credits',
  amount: number,
) {
  entities.popupCount += 1;
  entities.pickups = [
    ...entities.pickups,
    { id: entities.popupCount, resource, amount, elapsed: 0 },
  ];
  entities.sounds.push('pickup');
}
