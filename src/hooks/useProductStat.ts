import { useTranslation } from 'react-i18next';

import type en from '@/i18n/locales/en.json';

export type ProductStat = {
  label: string;
  value: string;
  /** Gain from upgrades, drawn after the value. */
  bonus?: string;
  /** Drawn after the bonus. */
  suffix?: string;
  /** Fractions of the full bar. */
  bar?: { base: number; total: number };
};

type StatNumbers = {
  base: number;
  total: number;
  /** Value of a full bar, no bar or bonus without it. */
  max?: number;
  seconds?: number;
};

export function useProductStat() {
  const { t } = useTranslation();

  return (
    key: keyof typeof en.shop.stats & keyof typeof en.shop.statValues,
    { base, total, max, seconds }: StatNumbers,
  ): ProductStat => {
    const label = t(`shop.stats.${key}`);
    const format = (value: number) => t(`shop.statValues.${key}`, { value });
    const suffix =
      seconds === undefined ? undefined : t('shop.statValues.unloadInterval', { seconds });

    if (max === undefined) return { label, value: format(total), suffix };

    const bar = { base: base / max, total: total / max };
    if (total <= base) return { label, value: format(total), suffix, bar };

    const gain = Math.round((total - base) * 100) / 100; // drops float noise
    return { label, value: format(base), bonus: `+ ${gain}`, suffix, bar };
  };
}
