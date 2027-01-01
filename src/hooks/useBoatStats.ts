import { BOAT_MODULES, type BoatModule } from '@/constants/boatUpgrades';
import { BOATS, BOAT_IDS, type Boat, type BoatConfig } from '@/constants/boats';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { useProductStat } from './useProductStat';

const MAX_LEVELS = Object.fromEntries(BOAT_MODULES.map((module) => [module, Infinity]));
const MAXED_BOATS = BOAT_IDS.map((boat) => getBoatConfig(boat, MAX_LEVELS));

type StatField =
  | 'gasolineCapacity'
  | 'airCapacity'
  | 'trunkCapacity'
  | 'gasolineRefillRate'
  | 'airRefillRate'
  | 'unloadStep';

/** Labels and values describing the boat with the upgrade levels applied. */
export function useBoatStats(
  boat: Boat,
  levels?: Partial<Record<BoatModule, number>>,
  showUpgrades = false,
) {
  const productStat = useProductStat();
  const config: BoatConfig = getBoatConfig(boat, levels);

  const stat = (key: Parameters<typeof productStat>[0], field: StatField, seconds?: number) =>
    productStat(key, {
      base: BOATS[boat][field],
      total: config[field],
      max: showUpgrades ? Math.max(...MAXED_BOATS.map((maxed) => maxed[field])) : undefined,
      seconds,
    });

  return [
    stat('gasoline', 'gasolineCapacity'),
    stat('air', 'airCapacity'),
    stat('trunk', 'trunkCapacity'),
    stat('gasolineRefill', 'gasolineRefillRate'),
    stat('airRefill', 'airRefillRate'),
    stat('unload', 'unloadStep', config.unloadInterval / 1000),
  ];
}
