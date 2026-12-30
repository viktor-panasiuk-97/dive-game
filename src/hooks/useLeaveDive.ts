import { router } from 'expo-router';
import { useState } from 'react';

import type { GameLoop } from '@engine/loop/createGameLoop';

import { INTRO_LEVEL } from '@/constants/levels';
import { RESOURCE_PRICES } from '@/constants/resources';
import type { GameEntities } from '@/game/entities';
import { takeCargo } from '@/game/takeCargo';
import { useDiveIncomeStore, useProfileStore, useSettingsStore } from '@/store';
import { getCargoRows } from '@/utils/getCargoRows';
import { getCargoValue } from '@/utils/getCargoValue';
import { getTrunkLoad } from '@/utils/getTrunkLoad';

/**
 * The boat's cargo as it will be sold, and the sale that ends the dive. The introduction dive pays
 * only once, after all its steps.
 */
export function useLeaveDive(
  loop: GameLoop<GameEntities>,
  onLeave: () => void,
  isIntroDone: boolean,
) {
  const [cargo] = useState(() => ({ ...loop.entities.boat.trunk }));
  const addCredits = useProfileStore((state) => state.addCredits);
  const setIncome = useDiveIncomeStore((state) => state.setIncome);
  // Read once, so the dialog doesn't change while it closes after the sale.
  const [wasRewarded] = useState(() => useSettingsStore.getState().introDiveRewarded);
  const markIntroDiveRewarded = useSettingsStore((state) => state.markIntroDiveRewarded);
  const isIntro = loop.entities.levelId === INTRO_LEVEL;
  const isPaid = !isIntro || (isIntroDone && !wasRewarded);

  const leave = () => {
    const cargoValue = getCargoValue(takeCargo(loop.entities), RESOURCE_PRICES);

    onLeave();

    if (isPaid) {
      addCredits(cargoValue);
      setIncome(cargoValue + loop.entities.chestIncome);
      if (isIntro) markIntroDiveRewarded();
    }

    router.dismissTo('/play');
  };

  return {
    rows: getCargoRows(cargo, RESOURCE_PRICES),
    totalWeight: getTrunkLoad(cargo),
    totalPrice: getCargoValue(cargo, RESOURCE_PRICES),
    isPaid,
    leave,
  };
}
