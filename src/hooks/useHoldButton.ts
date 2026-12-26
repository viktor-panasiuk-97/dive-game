import { impactAsync, type ImpactFeedbackStyle } from 'expo-haptics';
import { useState } from 'react';
import { usePanGesture } from 'react-native-gesture-handler';

/** Gesture of a button that stays pressed while a finger is on it and vibrates when touched. */
export function useHoldButton(
  onPressedChange: (pressed: boolean) => void,
  feedback: ImpactFeedbackStyle,
) {
  const [pressed, setPressed] = useState(false);

  const press = (next: boolean) => {
    setPressed(next);
    onPressedChange(next);
  };

  const gesture = usePanGesture({
    runOnJS: true,
    minDistance: 0,
    onBegin: () => {
      impactAsync(feedback);
      press(true);
    },
    onFinalize: () => press(false),
  });

  return { pressed, gesture };
}
