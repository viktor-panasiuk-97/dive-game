import { useEffect } from 'react';
import { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { selectBurrHeat } from '@/game/selectors';

/** Slides the heat fill up from under the circle on the UI thread, without re-renders. */
export function useHeatStyle(loop: GameLoop<GameEntities>, size: number, fillHeight: number) {
  const heat = useSharedValue(selectBurrHeat(loop));

  useEffect(() => {
    let last = heat.get();

    return loop.subscribe(() => {
      const next = selectBurrHeat(loop);

      if (next === last) return;

      last = next;
      heat.set(next);
    });
  }, [loop, heat]);

  return useAnimatedStyle(() => ({
    transform: [{ translateY: size - heat.get() * fillHeight }],
  }));
}
