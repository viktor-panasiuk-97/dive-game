import { router } from 'expo-router';
import { useState } from 'react';

import { RESOURCE_PRICES } from '@/constants/resources';
import { useProfileStore, useSaveStore } from '@/store';
import { getCargoValue } from '@/utils/getCargoValue';

/** Starts a dive, asking first whether to continue the saved one. A declined save has its boat cargo sold. */
export function useDiveStart() {
  const snapshot = useSaveStore((state) => state.snapshots.regular);
  const clearSnapshot = useSaveStore((state) => state.clearSnapshot);
  const addCredits = useProfileStore((state) => state.addCredits);
  const [asks, setAsks] = useState(false);

  const open = () => {
    setAsks(false);
    router.push('/game');
  };

  return {
    asks,
    cargoValue: snapshot ? getCargoValue(snapshot.boatTrunk, RESOURCE_PRICES) : 0,
    start: () => (snapshot ? setAsks(true) : open()),
    resume: open,
    discard: () => {
      if (snapshot) addCredits(getCargoValue(snapshot.boatTrunk, RESOURCE_PRICES));

      clearSnapshot('regular');
      open();
    },
    cancel: () => setAsks(false),
  };
}
