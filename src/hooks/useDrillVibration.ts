import { useEffect } from 'react';
import { Platform } from 'react-native';
import { AndroidHaptics, performAndroidHapticsAsync } from 'expo-haptics';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { useSettingsStore } from '@/store';
import { isGameOver } from '@/utils/isGameOver';

const TICK_PERIOD = 120; // ms
// The softest tick needs Android 14.
const TICK =
  Number(Platform.Version) >= 34
    ? AndroidHaptics.Segment_Frequent_Tick
    : AndroidHaptics.Text_Handle_Move;

/** Ticks very lightly while the submarine drills, unless turned off in the settings. */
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
      performAndroidHapticsAsync(TICK);
    });
  }, [loop, enabled]);
}
