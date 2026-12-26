import { router } from 'expo-router';
import { useState } from 'react';

import type { GameLoop } from '@engine/loop/createGameLoop';

import { mapResources, RESOURCES } from '@/constants/resources';
import type { GameEntities } from '@/game/entities';
import { takeCargo } from '@/game/takeCargo';
import { useProfileStore } from '@/store';
import { getCargoRows } from '@/utils/getCargoRows';
import { getCargoValue } from '@/utils/getCargoValue';
import { getTrunkLoad } from '@/utils/getTrunkLoad';

const RESOURCE_PRICES = mapResources((resource) => RESOURCES[resource].price);

/** The boat's cargo as it will be sold, and the sale that ends the dive. */
export function useLeaveDive(loop: GameLoop<GameEntities>) {
  const [cargo] = useState(() => ({ ...loop.entities.boat.trunk }));
  const addCredits = useProfileStore((state) => state.addCredits);

  const leave = () => {
    addCredits(getCargoValue(takeCargo(loop.entities), RESOURCE_PRICES));
    router.dismissTo('/play');
  };

  return {
    rows: getCargoRows(cargo, RESOURCE_PRICES),
    totalWeight: getTrunkLoad(cargo),
    totalPrice: getCargoValue(cargo, RESOURCE_PRICES),
    leave,
  };
}
