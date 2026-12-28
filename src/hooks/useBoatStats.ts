import { useTranslation } from 'react-i18next';

import type en from '@/i18n/locales/en.json';
import type { BoatModule } from '@/constants/boatUpgrades';
import type { Boat } from '@/constants/boats';
import { getBoatConfig } from '@/utils/getBoatConfig';

/** Labels and values describing the boat with the upgrade levels applied. */
export function useBoatStats(boat: Boat, levels?: Partial<Record<BoatModule, number>>) {
  const { t } = useTranslation();
  const config = getBoatConfig(boat, levels);

  const stat = (key: keyof typeof en.shop.statValues, values: Record<string, number>) => ({
    label: t(`shop.stats.${key}`),
    value: t(`shop.statValues.${key}`, values),
  });

  return [
    stat('gasoline', { value: config.gasolineCapacity }),
    stat('air', { value: config.airCapacity }),
    stat('trunk', { value: config.trunkCapacity }),
    stat('gasolineRefill', { value: config.gasolineRefillRate }),
    stat('airRefill', { value: config.airRefillRate }),
    stat('unload', { value: config.unloadStep, seconds: config.unloadInterval / 1000 }),
  ];
}
