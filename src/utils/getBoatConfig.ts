import { BOAT_MODULES, BOAT_MODULE_STATS, type BoatModule } from '@/constants/boatUpgrades';
import { BOATS, type Boat, type BoatConfig } from '@/constants/boats';
import { getBoatModuleValue } from './getBoatModuleValue';

/** The boat's config with its upgrades applied. */
export function getBoatConfig(
  boat: Boat,
  levels: Partial<Record<BoatModule, number>> = {},
): BoatConfig {
  const config = { ...BOATS[boat] };

  for (const module of BOAT_MODULES) {
    config[BOAT_MODULE_STATS[module]] = getBoatModuleValue(boat, module, levels[module] ?? 0);
  }

  return config;
}
