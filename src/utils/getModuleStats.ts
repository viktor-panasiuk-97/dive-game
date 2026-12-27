import { SUBMARINES, type Submarine } from '@/constants/submarines';
import { type ModuleStats, UPGRADES, type UpgradeModule } from '@/constants/upgrades';

/** What a submarine's module gives at the upgrade level, 0 being the one it's bought with. */
export function getModuleStats(
  submarine: Submarine,
  module: UpgradeModule,
  level: number,
): ModuleStats {
  const levels = UPGRADES[submarine][module];

  // A save may hold a higher level than there is now.
  if (level > 0) return levels[Math.min(level, levels.length) - 1];

  const config = SUBMARINES[submarine];
  const baseStats: Record<UpgradeModule, ModuleStats> = {
    engine: { value: config.engine },
    body: { value: config.health, maxDepth: config.maxDepth },
    trunk: { value: config.trunkCapacity },
    gasoline: { value: config.gasolineCapacity },
    air: { value: config.airCapacity },
    drill: { value: config.drillSpeed },
    burr: { value: config.burrHardness },
    radar: { value: config.radarRange, radarWear: config.radarWear },
  };

  return baseStats[module];
}
