import { useState } from 'react';
import { usePanGesture } from 'react-native-gesture-handler';

/** Gesture of a button that stays pressed while a finger is on it. */
export function useHoldButton(onPressedChange: (pressed: boolean) => void) {
  const [pressed, setPressed] = useState(false);

  const press = (next: boolean) => {
    setPressed(next);
    onPressedChange(next);
  };

  const gesture = usePanGesture({
    runOnJS: true,
    minDistance: 0,
    onBegin: () => press(true),
    onFinalize: () => press(false),
  });

  return { pressed, gesture };
}
