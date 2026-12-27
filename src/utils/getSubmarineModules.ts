import type { Submarine } from '@/constants/submarines';
import { UPGRADE_MODULES, type UpgradeModule } from '@/constants/upgrades';
import { getModuleValue } from './getModuleValue';

/** Values of all the submarine's modules with its upgrades applied. */
export function getSubmarineModules(
  submarine: Submarine,
  levels: Partial<Record<UpgradeModule, number>> = {},
) {
  return Object.fromEntries(
    UPGRADE_MODULES.map((module) => [
      module,
      getModuleValue(submarine, module, levels[module] ?? 0),
    ]),
  ) as Record<UpgradeModule, number>;
}
