import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { type GameEntities, SUBMARINE_SIZE } from '@/game/entities';
import { getUnloadArea } from '@/utils/getUnloadArea';

/** True while the submarine's center is in the area under the barge. */
function isInArea({ map, submarine }: GameEntities) {
  const area = getUnloadArea(map);
  const x = submarine.x + SUBMARINE_SIZE / 2;
  const y = -(submarine.y + SUBMARINE_SIZE / 2);

  return x >= area.x && x <= area.x + area.width && y >= area.y && y <= area.y + area.height;
}

/** Moves gasoline and air from the boat into the submarine's tanks. */
function mutateRefill(entities: GameEntities, delta: number) {
  const { boat, capacity } = entities;
  const seconds = delta / 1000;
  const gasoline = Math.min(
    boat.config.gasolineRefillRate * seconds,
    boat.gasoline,
    capacity.gasoline - entities.gasoline,
  );
  const air = Math.min(boat.config.airRefillRate * seconds, boat.air, capacity.air - entities.air);

  entities.gasoline += gasoline;
  boat.gasoline -= gasoline;
  entities.air += air;
  boat.air -= air;
}

/** Sets `station` while the submarine is under the barge and refills gasoline and air there. */
export const StationHandler: GameSystem<GameEntities> = (entities, { time }) => {
  entities.station = isInArea(entities);

  if (entities.station) mutateRefill(entities, clampFrameDelta(time.delta));

  return entities;
};
