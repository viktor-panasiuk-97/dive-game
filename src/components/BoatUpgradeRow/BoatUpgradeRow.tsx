import { useTranslation } from 'react-i18next';

import { UpgradeRow } from '@/components/UpgradeRow';
import { BOAT_MODULE_ICONS, TIMED_BOAT_MODULES, type BoatModule } from '@/constants/boatUpgrades';
import { BOATS, type Boat } from '@/constants/boats';
import { useBoatUpgrade } from '@/hooks/useBoatUpgrade';

type BoatUpgradeRowProps = {
  boat: Boat;
  module: BoatModule;
};

export function BoatUpgradeRow({ boat, module }: BoatUpgradeRowProps) {
  const { t } = useTranslation();
  const { level, maxLevel, milestones, value, next, affordable, upgrade } = useBoatUpgrade(
    boat,
    module,
  );
  const seconds = BOATS[boat].unloadInterval / 1000;
  const format = (amount: number) =>
    t(`inventory.boatValues.${module}`, { value: amount, seconds });

  return (
    <UpgradeRow
      icon={BOAT_MODULE_ICONS[module]}
      timed={TIMED_BOAT_MODULES.includes(module)}
      name={t(`inventory.boatModules.${module}`)}
      description={t(`inventory.boatDescriptions.${module}`)}
      level={level}
      maxLevel={maxLevel}
      milestones={milestones}
      current={format(value)}
      next={next ? format(next.value) : undefined}
      price={next?.price}
      affordable={affordable}
      onUpgrade={upgrade}
    />
  );
}
