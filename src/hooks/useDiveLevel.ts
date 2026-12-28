import { useRef, useState } from 'react';

import { FIRST_LEVEL, type LevelId, LEVELS } from '@/constants/levels';
import { useProfileStore, useSaveStore } from '@/store';

/** Level of the dive: the saved dive's own one, or `chosen` for a new dive. Restarting pays for it again. */
export function useDiveLevel(chosen: LevelId = FIRST_LEVEL) {
  const [levelId] = useState(() => useSaveStore.getState().snapshots.regular?.levelId ?? chosen);
  const [attempt, setAttempt] = useState(0);
  const spendCredits = useProfileStore((state) => state.spendCredits);
  const paidAttemptRef = useRef(0);

  const restart = () => {
    // A second quick press comes before the new attempt is rendered.
    if (paidAttemptRef.current > attempt) return;

    const { price } = LEVELS[levelId];

    if (price > 0 && !spendCredits(price)) return;

    paidAttemptRef.current = attempt + 1;
    setAttempt(attempt + 1);
  };

  return { levelId, attempt, restart };
}
