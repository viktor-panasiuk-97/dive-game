import { useTranslation } from 'react-i18next';

import { UpgradeRow } from '@/components/UpgradeRow';
import type { Submarine } from '@/constants/submarines';
import type { ModuleStats, UpgradeModule } from '@/constants/upgrades';
import { useUpgrade } from '@/hooks/useUpgrade';
import { getEnginePower } from '@/utils/getEnginePower';
import { getRadarScans } from '@/utils/getRadarScans';

type SubmarineUpgradeRowProps = {
  submarine: Submarine;
  module: UpgradeModule;
};

export function SubmarineUpgradeRow({ submarine, module }: SubmarineUpgradeRowProps) {
  const { t } = useTranslation();
  const { level, maxLevel, milestones, stats, next, affordable, upgrade } = useUpgrade(
    submarine,
    module,
  );

  const format = ({ value, maxDepth, radarWear, coolGround }: ModuleStats) =>
    coolGround
      ? t('inventory.coolBurr', { value, ground: t(`groundNames.${coolGround}`) })
      : t(`inventory.values.${module}`, {
          value: module === 'engine' ? getEnginePower(value) : value,
          depth: maxDepth,
          scans: radarWear && getRadarScans(radarWear),
        });

  return (
    <UpgradeRow
      icon={module}
      name={t(`inventory.modules.${module}`)}
      description={t(`inventory.descriptions.${module}`)}
      level={level}
      maxLevel={maxLevel}
      milestones={milestones}
      current={format(stats)}
      next={next ? format(next) : undefined}
      price={next?.price}
      affordable={affordable}
      onUpgrade={upgrade}
    />
  );
}
