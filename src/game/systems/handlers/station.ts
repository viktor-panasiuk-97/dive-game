import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { type GameEntities, SUBMARINE_SIZE } from '@/game/entities';
import { getUnloadArea } from '@/game/getUnloadArea';

const STATION_MODULE_HEALTH = 10; // health points

/** True while the submarine's center is in the area under the barge. */
function isInArea(entities: GameEntities) {
  const { submarine, boat } = entities;
  const area = getUnloadArea(entities, boat.config.size);
  const x = submarine.x + SUBMARINE_SIZE / 2;
  const y = -(submarine.y + SUBMARINE_SIZE / 2);

  return x >= area.x && x <= area.x + area.width && y >= area.y && y <= area.y + area.height;
}

/** Moves gasoline and air from the boat into the submarine's tanks. */
function mutateRefill(entities: GameEntities, delta: number) {
  const { boat, modules } = entities;
  const seconds = delta / 1000;
  const gasoline = Math.min(
    boat.config.gasolineRefillRate * seconds,
    boat.gasoline,
    modules.gasoline - entities.gasoline,
  );
  const air = Math.min(boat.config.airRefillRate * seconds, boat.air, modules.air - entities.air);

  entities.gasoline += gasoline;
  boat.gasoline -= gasoline;
  entities.air += air;
  boat.air -= air;
}

/** Patches up a nearly worn out burr and radar. */
function mutateRepair(entities: GameEntities) {
  entities.burrHealth = Math.max(entities.burrHealth, STATION_MODULE_HEALTH);
  entities.radarHealth = Math.max(entities.radarHealth, STATION_MODULE_HEALTH);
}

/** Sets `station` while the submarine is under the barge and refills and repairs there. */
export const StationHandler: GameSystem<GameEntities> = (entities, { time }) => {
  entities.station = isInArea(entities);

  if (entities.station) {
    mutateRefill(entities, clampFrameDelta(time.delta));
    mutateRepair(entities);
  }

  return entities;
};
