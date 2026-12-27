import { type Submarine, SUBMARINES } from '@/constants/submarines';
import { type ModuleStats, UPGRADE_MODULES, type UpgradeModule } from '@/constants/upgrades';
import { getModuleStats } from './getModuleStats';

/** Values of all the submarine's modules with its upgrades applied, and what the body, the radar and the burr give besides them. */
export function getSubmarineModules(
  submarine: Submarine,
  levels: Partial<Record<UpgradeModule, number>> = {},
) {
  const stats = Object.fromEntries(
    UPGRADE_MODULES.map((module) => [
      module,
      getModuleStats(submarine, module, levels[module] ?? 0),
    ]),
  ) as Record<UpgradeModule, ModuleStats>;
  const values = Object.fromEntries(
    UPGRADE_MODULES.map((module) => [module, stats[module].value]),
  ) as Record<UpgradeModule, number>;
  const { maxDepth, radarWear } = SUBMARINES[submarine];

  return {
    ...values,
    maxDepth: stats.body.maxDepth ?? maxDepth,
    radarWear: stats.radar.radarWear ?? radarWear,
    coolGround: stats.burr.coolGround ?? null,
  };
}
