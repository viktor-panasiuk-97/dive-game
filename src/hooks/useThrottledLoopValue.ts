import { useEffect, useState } from 'react';

import type { GameLoop } from '@engine/loop/createGameLoop';
import type { LoopEntities } from '@engine/loop/types';

export const UPDATE_INTERVAL = 1000; // ms

/**
 * Loop value that re-renders only when it changes, at most once per `UPDATE_INTERVAL`. Zero comes through
 * at once, as the loop stops when a supply runs out. `select` must be stable.
 */
export function useThrottledLoopValue<E extends LoopEntities>(
  loop: GameLoop<E>,
  select: (loop: GameLoop<E>) => number,
) {
  const [value, setValue] = useState(() => select(loop));

  useEffect(() => {
    let updatedAt = -Infinity; // ms
    let last = NaN;

    return loop.subscribe(() => {
      const next = select(loop);
      const now = performance.now();

      if (next === last || (next !== 0 && now - updatedAt < UPDATE_INTERVAL)) return;

      last = next;
      updatedAt = now;
      setValue(next);
    });
  }, [loop, select]);

  return value;
}
