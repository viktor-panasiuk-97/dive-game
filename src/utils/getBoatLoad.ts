import type { GameEntities } from '@/game/entities';
import { getItemsWeight } from './getItemsWeight';
import { getTrunkLoad } from './getTrunkLoad';

/** Kg taken in the boat's hold by the delivered resources and the items loaded in the garage. */
export function getBoatLoad({ trunk, items }: GameEntities['boat']) {
  return getTrunkLoad(trunk) + getItemsWeight(items);
}
