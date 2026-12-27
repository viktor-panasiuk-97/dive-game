import { useEffect } from 'react';
import { impactAsync, ImpactFeedbackStyle } from 'expo-haptics';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { useSettingsStore } from '@/store';
import { isGameOver } from '@/utils/isGameOver';

const TICK_PERIOD = 120; // ms

/** Ticks lightly while the submarine drills, unless turned off in the settings. */
export function useDrillVibration(loop: GameLoop<GameEntities>) {
  const enabled = useSettingsStore((state) => state.drillVibration);

  useEffect(() => {
    if (!enabled) return;

    let tickedAt = 0;

    return loop.subscribe(() => {
      if (!loop.entities.submarine.drilling || isGameOver(loop.entities)) return;

      const now = performance.now();

      if (now - tickedAt < TICK_PERIOD) return;

      tickedAt = now;
      impactAsync(ImpactFeedbackStyle.Light);
    });
  }, [loop, enabled]);
}
