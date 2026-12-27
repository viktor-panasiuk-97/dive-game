import { useTranslation } from 'react-i18next';

import { UpgradeRow } from '@/components/UpgradeRow';
import type { Submarine } from '@/constants/submarines';
import type { UpgradeModule } from '@/constants/upgrades';
import { useUpgrade } from '@/hooks/useUpgrade';

type SubmarineUpgradeRowProps = {
  submarine: Submarine;
  module: UpgradeModule;
};

export function SubmarineUpgradeRow({ submarine, module }: SubmarineUpgradeRowProps) {
  const { t } = useTranslation();
  const { level, maxLevel, value, next, affordable, upgrade } = useUpgrade(submarine, module);

  return (
    <UpgradeRow
      icon={module}
      name={t(`inventory.modules.${module}`)}
      description={t(`inventory.descriptions.${module}`)}
      level={level}
      maxLevel={maxLevel}
      current={t(`inventory.values.${module}`, { value })}
      next={next ? t(`inventory.values.${module}`, { value: next.value }) : undefined}
      price={next?.price}
      affordable={affordable}
      onUpgrade={upgrade}
    />
  );
}
