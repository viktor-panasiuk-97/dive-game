import { SUBMARINE_IDS, type Submarine } from '@/constants/submarines';
import { UPGRADE_MODULES, type UpgradeModule } from '@/constants/upgrades';
import { getEnginePower } from '@/utils/getEnginePower';
import { getSubmarineModules } from '@/utils/getSubmarineModules';
import { useProductStat } from './useProductStat';

const MAX_LEVELS = Object.fromEntries(UPGRADE_MODULES.map((module) => [module, Infinity]));
const MAXED_SUBMARINES = SUBMARINE_IDS.map((submarine) =>
  getSubmarineModules(submarine, MAX_LEVELS),
);

type Modules = ReturnType<typeof getSubmarineModules>;

/** Labels and values describing the submarine with the upgrade levels applied. */
export function useSubmarineStats(
  submarine: Submarine,
  levels?: Partial<Record<UpgradeModule, number>>,
  showUpgrades = false,
) {
  const productStat = useProductStat();
  const bought = getSubmarineModules(submarine);
  const modules = getSubmarineModules(submarine, levels);

  const stat = (key: Parameters<typeof productStat>[0], read: (from: Modules) => number) =>
    productStat(key, {
      base: read(bought),
      total: read(modules),
      max: showUpgrades ? Math.max(...MAXED_SUBMARINES.map(read)) : undefined,
    });

  return [
    stat('engine', ({ engine }) => getEnginePower(engine)),
    stat('health', ({ body }) => body),
    stat('depth', ({ maxDepth }) => maxDepth),
    stat('gasoline', ({ gasoline }) => gasoline),
    stat('air', ({ air }) => air),
    stat('trunk', ({ trunk }) => trunk),
    stat('drillSpeed', ({ drill }) => drill),
    stat('burrHardness', ({ burr }) => burr),
    stat('radar', ({ radar }) => radar),
  ];
}
