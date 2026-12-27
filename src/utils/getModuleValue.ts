import { SUBMARINES, type Submarine } from '@/constants/submarines';
import { UPGRADES, type UpgradeModule } from '@/constants/upgrades';
import { HEALTH_CAPACITY } from '@/game/entities';

/** Value of a submarine's module at the upgrade level, 0 being the one it's bought with. */
export function getModuleValue(submarine: Submarine, module: UpgradeModule, level: number) {
  if (level > 0) return UPGRADES[submarine][module][level - 1].value;

  const { gasolineCapacity, airCapacity, trunkCapacity, drillSpeed, burrHardness, engine } =
    SUBMARINES[submarine];
  const baseValues: Record<UpgradeModule, number> = {
    engine,
    body: HEALTH_CAPACITY,
    trunk: trunkCapacity,
    gasoline: gasolineCapacity,
    air: airCapacity,
    drill: drillSpeed,
    burr: burrHardness,
  };

  return baseValues[module];
}
