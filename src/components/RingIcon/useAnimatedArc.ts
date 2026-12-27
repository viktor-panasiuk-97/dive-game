import { useEffect } from 'react';
import { Easing, useDerivedValue, useSharedValue, withTiming } from 'react-native-reanimated';

import { UPDATE_INTERVAL } from '@/hooks/useThrottledLoopValue';
import { getTaperedArcPath, type TaperedArc } from '@/utils/getTaperedArcPath';

const QUICK = { duration: 600, easing: Easing.out(Easing.quad) }; // ms
const STEADY = { duration: UPDATE_INTERVAL, easing: Easing.linear };

/**
 * Arc path that slides to the new progress on the UI thread, without re-renders. `isSteady` is for
 * throttled values, so they move without stops.
 */
export function useAnimatedArc(
  { center, innerRadius, startWidth, endWidth, progress }: TaperedArc,
  isSteady?: boolean,
) {
  const shown = useSharedValue(progress);

  useEffect(() => {
    shown.set(withTiming(progress, isSteady ? STEADY : QUICK));
  }, [progress, isSteady, shown]);

  return useDerivedValue(() => {
    const current = Math.min(shown.get(), 1);

    return current > 0
      ? getTaperedArcPath({ center, innerRadius, startWidth, endWidth, progress: current })
      : 'M 0 0';
  });
}
