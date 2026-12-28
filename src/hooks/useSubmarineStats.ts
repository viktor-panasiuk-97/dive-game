import { useTranslation } from 'react-i18next';

import type en from '@/i18n/locales/en.json';
import type { Submarine } from '@/constants/submarines';
import type { UpgradeModule } from '@/constants/upgrades';
import { getEnginePower } from '@/utils/getEnginePower';
import { getSubmarineModules } from '@/utils/getSubmarineModules';

/** Labels and values describing the submarine with the upgrade levels applied. */
export function useSubmarineStats(
  submarine: Submarine,
  levels?: Partial<Record<UpgradeModule, number>>,
) {
  const { t } = useTranslation();
  const modules = getSubmarineModules(submarine, levels);

  const stat = (key: keyof typeof en.shop.statValues, values: Record<string, number>) => ({
    label: t(`shop.stats.${key}`),
    value: t(`shop.statValues.${key}`, values),
  });

  return [
    stat('engine', { value: getEnginePower(modules.engine) }),
    stat('health', { value: modules.body }),
    stat('depth', { value: modules.maxDepth }),
    stat('gasoline', { value: modules.gasoline }),
    stat('air', { value: modules.air }),
    stat('trunk', { value: modules.trunk }),
    stat('drillSpeed', { value: modules.drill }),
    stat('burrHardness', { value: modules.burr }),
    stat('radar', { value: modules.radar }),
  ];
}
