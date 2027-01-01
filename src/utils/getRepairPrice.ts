import { FREE_CONDITION, REPAIR_PRICE_RATE } from '@/constants/repair';
import { type Submarine, SUBMARINES } from '@/constants/submarines';
import { UPGRADE_MODULES, type UpgradeModule, UPGRADES } from '@/constants/upgrades';

/** Credits to repair the hull fully, by the submarine's price with its upgrades and the damage. */
export function getRepairPrice(
  submarine: Submarine,
  levels: Partial<Record<UpgradeModule, number>> = {},
  condition: number,
) {
  const worth = UPGRADE_MODULES.reduce(
    (total, module) =>
      UPGRADES[submarine][module]
        .slice(0, levels[module] ?? 0)
        .reduce((sum, { price }) => sum + price, total),
    SUBMARINES[submarine].price,
  );
  const damage = (1 - condition) / (1 - FREE_CONDITION);

  return Math.ceil(worth * REPAIR_PRICE_RATE * damage);
}
