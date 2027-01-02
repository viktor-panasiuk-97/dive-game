import { useEffect } from 'react';
import { impactAsync, ImpactFeedbackStyle } from 'expo-haptics';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';

/** Vibrates lightly each time the lack of air, the overload or the oil damages the submarine. */
export function useSuffocationVibration(loop: GameLoop<GameEntities>) {
  useEffect(() => {
    let count = loop.entities.suffocationCount;

    return loop.subscribe(() => {
      if (loop.entities.suffocationCount === count) return;

      count = loop.entities.suffocationCount;
      impactAsync(ImpactFeedbackStyle.Light);
    });
  }, [loop]);
}
