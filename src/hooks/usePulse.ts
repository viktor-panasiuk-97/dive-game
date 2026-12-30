import { useEffect, useState } from 'react';
import { Animated } from 'react-native';

/** A scale that keeps growing to `maxScale` and back. */
export function usePulse(maxScale: number) {
  const [scale] = useState(() => new Animated.Value(1));

  useEffect(() => {
    const resize = (toValue: number) =>
      Animated.timing(scale, {
        toValue,
        duration: 900, // ms
        useNativeDriver: true,
      });
    const pulse = Animated.loop(Animated.sequence([resize(maxScale), resize(1)]));
    pulse.start();
    return () => pulse.stop();
  }, [scale, maxScale]);

  return scale;
}
