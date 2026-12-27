import { impactAsync, ImpactFeedbackStyle } from 'expo-haptics';
import { useRef } from 'react';
import { usePanGesture } from 'react-native-gesture-handler';
import { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

const MIDDLE_ZONE = 0.25; // part of the knob travel

export type Direction = {
  /** -1 (left) to 1 (right). */
  x: number;
  /** -1 (down) to 1 (up). */
  y: number;
};

/**
 * Drag handling of the pad. `radius` is half the pad size and `travel` is how far the knob
 * center can move from the pad center, both in dp.
 */
export function useDirectionPad(
  radius: number,
  travel: number,
  onDirectionChange?: (direction: Direction) => void,
) {
  const offset = useSharedValue({ x: 0, y: 0 });
  const isInMiddle = useRef(true);

  const moveKnob = (x: number, y: number) => {
    const deltaX = x - radius;
    const deltaY = y - radius;
    const limit = Math.min(1, travel / Math.hypot(deltaX, deltaY));
    const next = { x: deltaX * limit, y: deltaY * limit };

    const wasInMiddle = isInMiddle.current;
    isInMiddle.current = Math.hypot(next.x, next.y) <= travel * MIDDLE_ZONE;
    if (wasInMiddle && !isInMiddle.current) {
      impactAsync(ImpactFeedbackStyle.Light);
    }

    offset.set(next);
    onDirectionChange?.({ x: next.x / travel, y: -next.y / travel });
  };

  const gesture = usePanGesture({
    runOnJS: true,
    minDistance: 0,
    onBegin: (event) => moveKnob(event.x, event.y),
    onUpdate: (event) => moveKnob(event.x, event.y),
    onFinalize: () => moveKnob(radius, radius),
  });

  const knobStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.get().x }, { translateY: offset.get().y }],
  }));

  return { gesture, knobStyle };
}
