import { router } from 'expo-router';
import { useState } from 'react';

import type { GameLoop } from '@engine/loop/createGameLoop';

import { RESOURCE_PRICES } from '@/constants/resources';
import type { GameEntities } from '@/game/entities';
import { takeCargo } from '@/game/takeCargo';
import { useDiveIncomeStore, useProfileStore } from '@/store';
import { getCargoRows } from '@/utils/getCargoRows';
import { getCargoValue } from '@/utils/getCargoValue';
import { getTrunkLoad } from '@/utils/getTrunkLoad';

/** The boat's cargo as it will be sold, and the sale that ends the dive. */
export function useLeaveDive(loop: GameLoop<GameEntities>, onLeave: () => void) {
  const [cargo] = useState(() => ({ ...loop.entities.boat.trunk }));
  const addCredits = useProfileStore((state) => state.addCredits);
  const setIncome = useDiveIncomeStore((state) => state.setIncome);

  const leave = () => {
    const cargoValue = getCargoValue(takeCargo(loop.entities), RESOURCE_PRICES);

    addCredits(cargoValue);
    onLeave();
    setIncome(cargoValue + loop.entities.chestIncome);
    router.dismissTo('/play');
  };

  return {
    rows: getCargoRows(cargo, RESOURCE_PRICES),
    totalWeight: getTrunkLoad(cargo),
    totalPrice: getCargoValue(cargo, RESOURCE_PRICES),
    leave,
  };
}
