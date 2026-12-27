import type { GameEntities } from '@/game/entities';
import { getBoatLoad } from './getBoatLoad';
import { getTrunkLoad } from './getTrunkLoad';

/** True while the station unloads resources into the boat or refills gasoline or air. */
export function isTransferring({ station, trunk, boat, gasoline, air, capacity }: GameEntities) {
  if (!station) return false;

  const isUnloading = getTrunkLoad(trunk) > 0 && getBoatLoad(boat) < boat.config.trunkCapacity;
  const isRefueling = gasoline < capacity.gasoline && boat.gasoline > 0;
  const isRefillingAir = air < capacity.air && boat.air > 0;

  return isUnloading || isRefueling || isRefillingAir;
}
