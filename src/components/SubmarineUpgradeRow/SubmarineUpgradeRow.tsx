import { useTranslation } from 'react-i18next';

import { UpgradeRow } from '@/components/UpgradeRow';
import type { Submarine } from '@/constants/submarines';
import type { UpgradeModule } from '@/constants/upgrades';
import { useUpgrade } from '@/hooks/useUpgrade';
import { getEnginePower } from '@/utils/getEnginePower';

type SubmarineUpgradeRowProps = {
  submarine: Submarine;
  module: UpgradeModule;
};

export function SubmarineUpgradeRow({ submarine, module }: SubmarineUpgradeRowProps) {
  const { t } = useTranslation();
  const { level, maxLevel, value, next, affordable, upgrade } = useUpgrade(submarine, module);

  const format = (amount: number) =>
    t(`inventory.values.${module}`, {
      value: module === 'engine' ? getEnginePower(amount) : amount,
    });

  return (
    <UpgradeRow
      icon={module}
      name={t(`inventory.modules.${module}`)}
      description={t(`inventory.descriptions.${module}`)}
      level={level}
      maxLevel={maxLevel}
      current={format(value)}
      next={next ? format(next.value) : undefined}
      price={next?.price}
      affordable={affordable}
      onUpgrade={upgrade}
    />
  );
}
