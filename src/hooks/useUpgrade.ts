import type { Submarine } from '@/constants/submarines';
import { UPGRADES, type UpgradeModule } from '@/constants/upgrades';
import { useInventoryStore, useProfileStore } from '@/store';
import { getMilestones } from '@/utils/getMilestones';
import { getModuleStats } from '@/utils/getModuleStats';

/** State of one module of a submarine and buying its next level. */
export function useUpgrade(submarine: Submarine, module: UpgradeModule) {
  const level = useInventoryStore((state) => state.upgrades[submarine]?.[module] ?? 0);
  const upgradeModule = useInventoryStore((state) => state.upgradeModule);
  const credits = useProfileStore((state) => state.credits);
  const spendCredits = useProfileStore((state) => state.spendCredits);
  const levels = UPGRADES[submarine][module];
  const next = level < levels.length ? levels[level] : null;

  const upgrade = () => {
    // A second quick press comes before the new level is rendered.
    const boughtLevel = useInventoryStore.getState().upgrades[submarine]?.[module] ?? 0;

    if (!next || boughtLevel !== level || !spendCredits(next.price)) return;

    upgradeModule(submarine, module);
  };

  return {
    level,
    maxLevel: levels.length,
    milestones: getMilestones(levels),
    stats: getModuleStats(submarine, module, level),
    next,
    affordable: !!next && credits >= next.price,
    upgrade,
  };
}
