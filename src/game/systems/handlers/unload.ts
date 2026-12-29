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

/** Drops the oldest portion once its popup is over. */
function mutateDropUnload(entities: GameEntities) {
  const oldest = entities.unloads[0];

  if (oldest && oldest.elapsed >= UNLOAD_POPUP_DURATION) {
    entities.unloads = entities.unloads.slice(1);
  }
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
  entities.popupCount += 1;
  entities.unloads = [
    ...entities.unloads,
    { id: entities.popupCount, resource, amount, elapsed: 0 },
  ];
}

/** Unloads the trunk portion by portion while the submarine is at the station. */
export const UnloadHandler: GameSystem<GameEntities> = (entities, { time }) => {
  const delta = clampFrameDelta(time.delta);

  for (let index = 0; index < entities.unloads.length; index++) {
    entities.unloads[index].elapsed += delta;
  }

  mutateDropUnload(entities);

  entities.unloadCooldown = Math.max(0, entities.unloadCooldown - delta);

  if (entities.station && entities.unloadCooldown === 0) mutateRelease(entities);

  return entities;
};
