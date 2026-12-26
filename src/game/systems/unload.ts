import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { RESOURCE_NAMES } from '@/constants/resources';
import type { GameEntities } from '@/game/entities';

export const UNLOAD_POPUP_DURATION = 1200; // ms
const UNLOAD_INTERVAL = 600; // ms
const UNLOAD_STEP = 10; // kg

/** Takes the next portion of one resource out of the trunk and announces it. */
function mutateRelease(entities: GameEntities) {
  const { trunk } = entities;
  const resource = RESOURCE_NAMES.find((name) => trunk[name] > 0);

  if (!resource) return;

  const amount = Math.min(trunk[resource], UNLOAD_STEP);

  trunk[resource] -= amount;
  entities.unloadCooldown = UNLOAD_INTERVAL;
  entities.unloadCount += 1;
  entities.unloads = [
    ...entities.unloads,
    { id: entities.unloadCount, resource, amount, elapsed: 0 },
  ];
}

/** Empties the trunk portion by portion while the submarine is at the station. */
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
