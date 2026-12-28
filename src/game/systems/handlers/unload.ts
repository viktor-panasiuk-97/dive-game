import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { RESOURCE_NAMES } from '@/constants/resources';
import type { GameEntities } from '@/game/entities';
import { getBoatLoad } from '@/utils/getBoatLoad';

export const UNLOAD_POPUP_DURATION = 1200; // ms

function findLoadedResource({ trunk }: GameEntities) {
  for (let index = 0; index < RESOURCE_NAMES.length; index++) {
    if (trunk[RESOURCE_NAMES[index]] > 0) return RESOURCE_NAMES[index];
  }

  return null;
}

/** Drops the portions whose popups are over, replacing the list only then. */
function mutateDropUnloads(entities: GameEntities) {
  const { unloads } = entities;
  let hasExpired = false;

  for (let index = 0; index < unloads.length && !hasExpired; index++) {
    hasExpired = unloads[index].elapsed >= UNLOAD_POPUP_DURATION;
  }

  if (!hasExpired) return;

  const left: GameEntities['unloads'] = [];

  for (let index = 0; index < unloads.length; index++) {
    if (unloads[index].elapsed < UNLOAD_POPUP_DURATION) left.push(unloads[index]);
  }

  entities.unloads = left;
}

/** Moves the next portion of one resource from the trunk to the boat, if it has room. */
function mutateRelease(entities: GameEntities) {
  const { trunk, boat } = entities;
  const resource = findLoadedResource(entities);

  if (!resource) return;

  const room = boat.config.trunkCapacity - getBoatLoad(boat);

  if (room <= 0) {
    // The hold is weighed again after the interval, not on the next frame.
    entities.unloadCooldown = boat.config.unloadInterval;
    return;
  }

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

  for (let index = 0; index < entities.unloads.length; index++) {
    entities.unloads[index].elapsed += delta;
  }

  mutateDropUnloads(entities);

  entities.unloadCooldown = Math.max(0, entities.unloadCooldown - delta);

  if (entities.station && entities.unloadCooldown === 0) mutateRelease(entities);

  return entities;
};
