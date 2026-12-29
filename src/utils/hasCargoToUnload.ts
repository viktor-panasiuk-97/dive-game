import type { GameEntities } from '@/game/entities';
import { getBoatLoad } from './getBoatLoad';
import { getTrunkLoad } from './getTrunkLoad';

/** True while the trunk holds something and the boat has room for it. */
export const hasCargoToUnload = ({ trunk, boat }: GameEntities) =>
  getTrunkLoad(trunk) > 0 && getBoatLoad(boat) < boat.config.trunkCapacity;
