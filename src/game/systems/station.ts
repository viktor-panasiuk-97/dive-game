import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import {
  AIR_CAPACITY,
  GASOLINE_CAPACITY,
  type GameEntities,
  SUBMARINE_SIZE,
} from '@/game/entities';
import { getUnloadArea } from '@/utils/getUnloadArea';

const GASOLINE_REFILL_RATE = 10; // L / s
const AIR_REFILL_RATE = 10; // kg / s

/** True while the submarine's center is in the area under the barge. */
function isInArea({ map, submarine }: GameEntities) {
  const area = getUnloadArea(map);
  const x = submarine.x + SUBMARINE_SIZE / 2;
  const y = -(submarine.y + SUBMARINE_SIZE / 2);

  return x >= area.x && x <= area.x + area.width && y >= area.y && y <= area.y + area.height;
}

function mutateRefill(entities: GameEntities, delta: number) {
  const seconds = delta / 1000;

  entities.gasoline = Math.min(
    GASOLINE_CAPACITY,
    entities.gasoline + GASOLINE_REFILL_RATE * seconds,
  );
  entities.air = Math.min(AIR_CAPACITY, entities.air + AIR_REFILL_RATE * seconds);
}

/** Sets `station` while the submarine is under the barge and refills gasoline and air there. */
export const StationHandler: GameSystem<GameEntities> = (entities, { time }) => {
  entities.station = isInArea(entities);

  if (entities.station) mutateRefill(entities, clampFrameDelta(time.delta));

  return entities;
};
