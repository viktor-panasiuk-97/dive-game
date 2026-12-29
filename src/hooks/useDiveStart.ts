import { router } from 'expo-router';
import { useState } from 'react';

import { RESOURCE_PRICES } from '@/constants/resources';
import { useSaveStore } from '@/store';
import { getCargoValue } from '@/utils/getCargoValue';

/**
 * Opens the level list, asking first whether to continue the saved dive. It's kept until a new one is entered.
 * Read on press, as the menu stays mounted under the game, which saves the dive many times.
 */
export function useDiveStart() {
  const [asks, setAsks] = useState(false);
  const [cargoValue, setCargoValue] = useState(0);

  const chooseLevel = () => {
    setAsks(false);
    router.push('/levels');
  };

  const start = () => {
    const snapshot = useSaveStore.getState().snapshots.regular;

    if (!snapshot) {
      chooseLevel();
      return;
    }

    setCargoValue(getCargoValue(snapshot.boatTrunk, RESOURCE_PRICES));
    setAsks(true);
  };

  return {
    asks,
    cargoValue,
    start,
    resume: () => {
      setAsks(false);
      router.push('/game');
    },
    chooseLevel,
    cancel: () => setAsks(false),
  };
}
