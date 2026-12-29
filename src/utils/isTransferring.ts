import type { GameEntities } from '@/game/entities';
import { hasCargoToUnload } from './hasCargoToUnload';

/** True while the station unloads resources into the boat or refills gasoline or air. */
export function isTransferring(entities: GameEntities) {
  const { station, boat, gasoline, air, modules } = entities;

  if (!station) return false;

  const isRefueling = gasoline < modules.gasoline && boat.gasoline > 0;
  const isRefillingAir = air < modules.air && boat.air > 0;

  return hasCargoToUnload(entities) || isRefueling || isRefillingAir;
}
