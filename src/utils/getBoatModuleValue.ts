import { BOAT_MODULE_STATS, BOAT_UPGRADES, type BoatModule } from '@/constants/boatUpgrades';
import { BOATS, type Boat } from '@/constants/boats';

/** Value of a boat's module at the upgrade level, 0 being the one it's bought with. */
export function getBoatModuleValue(boat: Boat, module: BoatModule, level: number) {
  const levels = BOAT_UPGRADES[boat][module];

  // A save may hold a higher level than there is now.
  return level > 0
    ? levels[Math.min(level, levels.length) - 1].value
    : BOATS[boat][BOAT_MODULE_STATS[module]];
}
