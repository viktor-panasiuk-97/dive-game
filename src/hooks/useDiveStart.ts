import { router } from 'expo-router';
import { useState } from 'react';

import { RESOURCE_PRICES } from '@/constants/resources';
import { useSaveStore } from '@/store';
import { getCargoValue } from '@/utils/getCargoValue';

/** Opens the level list, asking first whether to continue the saved dive. It's kept until a new one is entered. */
export function useDiveStart() {
  const snapshot = useSaveStore((state) => state.snapshots.regular);
  const [asks, setAsks] = useState(false);

  const chooseLevel = () => {
    setAsks(false);
    router.push('/levels');
  };

  return {
    asks,
    cargoValue: snapshot ? getCargoValue(snapshot.boatTrunk, RESOURCE_PRICES) : 0,
    start: () => (snapshot ? setAsks(true) : chooseLevel()),
    resume: () => {
      setAsks(false);
      router.push('/game');
    },
    chooseLevel,
    cancel: () => setAsks(false),
  };
}
