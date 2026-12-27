import { type Resource } from '@/constants/resources';
import type { GameEntities } from '@/game/entities';
import { getTrunkLoad } from '@/utils/getTrunkLoad';

const TRUNK_FULL_DURATION = 1500; // ms

/** Puts as much of the amount into the trunk as fits, reports the lack of room and returns what was loaded. */
export function mutateLoadTrunk(entities: GameEntities, resource: Resource, amount: number) {
  const { trunk } = entities;
  // A dive saved with a bigger trunk may hold more than fits now.
  const room = Math.max(0, entities.capacity.trunk - getTrunkLoad(trunk));
  const loaded = Math.min(amount, room);

  trunk[resource] += loaded;

  if (loaded > 0) {
    entities.sounds.push('pickup');
    entities.pickupCount += 1;
    entities.pickups = [
      ...entities.pickups,
      { id: entities.pickupCount, resource, amount: loaded, elapsed: 0 },
    ];
  }

  if (loaded < amount) entities.trunkFullTime = TRUNK_FULL_DURATION;

  return loaded;
}
