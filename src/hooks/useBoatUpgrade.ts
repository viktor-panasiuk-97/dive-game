import { BOAT_UPGRADES, type BoatModule } from '@/constants/boatUpgrades';
import type { Boat } from '@/constants/boats';
import { useInventoryStore, useProfileStore } from '@/store';
import { getBoatModuleValue } from '@/utils/getBoatModuleValue';
import { getMilestones } from '@/utils/getMilestones';

/** State of one module of a boat and buying its next level. */
export function useBoatUpgrade(boat: Boat, module: BoatModule) {
  const level = useInventoryStore((state) => state.boatUpgrades[boat]?.[module] ?? 0);
  const upgradeBoatModule = useInventoryStore((state) => state.upgradeBoatModule);
  const credits = useProfileStore((state) => state.credits);
  const spendCredits = useProfileStore((state) => state.spendCredits);
  const levels = BOAT_UPGRADES[boat][module];
  const next = level < levels.length ? levels[level] : null;

  const upgrade = () => {
    // A second quick press comes before the new level is rendered.
    const boughtLevel = useInventoryStore.getState().boatUpgrades[boat]?.[module] ?? 0;

    if (!next || boughtLevel !== level || !spendCredits(next.price)) return;

    upgradeBoatModule(boat, module);
  };

  return {
    level,
    maxLevel: levels.length,
    milestones: getMilestones(levels),
    value: getBoatModuleValue(boat, module, level),
    next,
    affordable: !!next && credits >= next.price,
    upgrade,
  };
}
