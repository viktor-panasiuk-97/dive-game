import { router } from 'expo-router';
import { useRef } from 'react';

import { INTRO_LEVEL, LEVELS, type LevelId } from '@/constants/levels';
import { RESOURCE_PRICES } from '@/constants/resources';
import { useProfileStore, useSaveStore } from '@/store';
import { getCargoValue } from '@/utils/getCargoValue';

/**
 * Starts a paid dive in a level. The saved dive is dropped only then: its boat cargo is sold and
 * counts toward the price. One call serves the whole level list, so only one dive can be paid for.
 */
export function useLevelEntry() {
  const snapshot = useSaveStore((state) => state.snapshots.regular);
  const clearSnapshot = useSaveStore((state) => state.clearSnapshot);
  const credits = useProfileStore((state) => state.credits);
  const addCredits = useProfileStore((state) => state.addCredits);
  const enteredRef = useRef(false);
  const cargoValue = snapshot ? getCargoValue(snapshot.boatTrunk, RESOURCE_PRICES) : 0;

  // A free level stays open even with a negative balance.
  const canEnter = (levelId: LevelId) => {
    const { price } = LEVELS[levelId];

    return price === 0 || credits + cargoValue >= price;
  };

  const enter = (levelId: LevelId) => {
    if (enteredRef.current || !canEnter(levelId)) return;

    enteredRef.current = true;

    if (levelId !== INTRO_LEVEL) {
      addCredits(cargoValue - LEVELS[levelId].price);
      clearSnapshot('regular');
    }

    // Replaced, so the way back skips the level list: the new dive is saved by then.
    router.replace({ pathname: '/game', params: { level: levelId } });
  };

  return { canEnter, enter, cargoValue };
}
