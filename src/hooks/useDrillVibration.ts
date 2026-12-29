import { useEffect } from 'react';
import { impactAsync, ImpactFeedbackStyle } from 'expo-haptics';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { useSettingsStore } from '@/store';
import { isDrillingRock } from '@/utils/isDrillingRock';
import { isGameOver } from '@/utils/isGameOver';

const TICK_PERIOD = 120; // ms
const ROCK_TICK_PERIOD = 70; // ms

/** Ticks while a cell is drilled, not on the way to the next one; hard and fast on a boulder, unless turned off in the settings. */
export function useDrillVibration(loop: GameLoop<GameEntities>) {
  const enabled = useSettingsStore((state) => state.drillVibration);

  useEffect(() => {
    if (!enabled) return;

    let tickedAt = 0;

    return loop.subscribe(() => {
      if (!loop.entities.submarine.drillTarget || isGameOver(loop.entities)) return;

      const now = performance.now();
      const isRock = isDrillingRock(loop.entities);

      if (now - tickedAt < (isRock ? ROCK_TICK_PERIOD : TICK_PERIOD)) return;

      tickedAt = now;
      impactAsync(isRock ? ImpactFeedbackStyle.Heavy : ImpactFeedbackStyle.Light);
    });
  }, [loop, enabled]);
}
