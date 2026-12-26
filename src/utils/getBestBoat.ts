import { BOATS, type Boat } from '@/constants/boats';

/** The most expensive of the owned boats. */
export const getBestBoat = (owned: readonly Boat[]) =>
  owned.reduce((best, boat) => (BOATS[boat].price > BOATS[best].price ? boat : best));
