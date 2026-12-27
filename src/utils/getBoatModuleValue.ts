import { BOAT_MODULE_STATS, BOAT_UPGRADES, type BoatModule } from '@/constants/boatUpgrades';
import { BOATS, type Boat } from '@/constants/boats';

/** Value of a boat's module at the upgrade level, 0 being the one it's bought with. */
export const getBoatModuleValue = (boat: Boat, module: BoatModule, level: number) =>
  level > 0 ? BOAT_UPGRADES[boat][module][level - 1].value : BOATS[boat][BOAT_MODULE_STATS[module]];
