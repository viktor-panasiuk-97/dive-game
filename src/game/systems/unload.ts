import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { RESOURCE_NAMES } from '@/constants/resources';
import type { GameEntities } from '@/game/entities';
import { getTrunkLoad } from '@/utils/getTrunkLoad';

export const UNLOAD_POPUP_DURATION = 1200; // ms

/** Moves the next portion of one resource from the trunk to the boat, if it has room. */
function mutateRelease(entities: GameEntities) {
  const { trunk, boat } = entities;
  const resource = RESOURCE_NAMES.find((name) => trunk[name] > 0);

  const room = boat.config.trunkCapacity - getTrunkLoad(boat.trunk);

  if (!resource || room <= 0) return;

  const amount = Math.min(trunk[resource], boat.config.unloadStep, room);

  trunk[resource] -= amount;
  boat.trunk[resource] += amount;
  entities.unloadCooldown = boat.config.unloadInterval;
  entities.unloadCount += 1;
  entities.unloads = [
    ...entities.unloads,
    { id: entities.unloadCount, resource, amount, elapsed: 0 },
  ];
}

/** Unloads the trunk portion by portion while the submarine is at the station. */
export const UnloadHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const delta = clampFrameDelta(time.delta);

  for (const unload of entities.unloads) unload.elapsed += delta;

  if (entities.unloads.some(({ elapsed }) => elapsed >= UNLOAD_POPUP_DURATION)) {
    entities.unloads = entities.unloads.filter(({ elapsed }) => elapsed < UNLOAD_POPUP_DURATION);
  }

  entities.unloadCooldown = Math.max(0, entities.unloadCooldown - delta);

  if (entities.station && entities.unloadCooldown === 0) mutateRelease(entities);

  return entities;
};
