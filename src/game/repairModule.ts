import type { RepairItem } from '@/constants/shopItems';
import { isGameOver } from '@/utils/isGameOver';
import { type GameEntities, MODULE_HEALTH_CAPACITY } from './entities';

const REPAIRED_HEALTH = {
  radarRepairBox: 'radarHealth',
  burrRepairBox: 'burrHealth',
} as const satisfies Record<RepairItem, keyof GameEntities>;

/** True at the station with the box in the boat and its module damaged. */
export function canRepair(entities: GameEntities, item: RepairItem) {
  return (
    entities.station &&
    !isGameOver(entities) &&
    (entities.boat.items[item] ?? 0) > 0 &&
    entities[REPAIRED_HEALTH[item]] < MODULE_HEALTH_CAPACITY
  );
}

/** Spends a box from the boat to repair its module fully. */
export function mutateRepairModule(entities: GameEntities, item: RepairItem) {
  const { boat } = entities;

  entities[REPAIRED_HEALTH[item]] = MODULE_HEALTH_CAPACITY;
  boat.items = { ...boat.items, [item]: (boat.items[item] ?? 0) - 1 };
}
