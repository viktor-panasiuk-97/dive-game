import { AIR_CAPACITY, GASOLINE_CAPACITY, type GameEntities } from '@/game/entities';
import { getTrunkLoad } from './getTrunkLoad';

/** True while the station unloads resources into the boat or refills gasoline or air. */
export function isTransferring({ station, trunk, boat, gasoline, air }: GameEntities) {
  if (!station) return false;

  const isUnloading =
    getTrunkLoad(trunk) > 0 && getTrunkLoad(boat.trunk) < boat.config.trunkCapacity;
  const isRefueling = gasoline < GASOLINE_CAPACITY && boat.gasoline > 0;
  const isRefillingAir = air < AIR_CAPACITY && boat.air > 0;

  return isUnloading || isRefueling || isRefillingAir;
}
