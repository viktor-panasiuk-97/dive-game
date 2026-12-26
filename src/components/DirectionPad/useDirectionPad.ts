import { usePanGesture } from 'react-native-gesture-handler';
import { useDerivedValue, useSharedValue } from 'react-native-reanimated';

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

  const moveKnob = (x: number, y: number) => {
    const deltaX = x - radius;
    const deltaY = y - radius;
    const limit = Math.min(1, travel / Math.hypot(deltaX, deltaY));
    const next = { x: deltaX * limit, y: deltaY * limit };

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

  const knobTransform = useDerivedValue(() => [
    { translateX: offset.get().x },
    { translateY: offset.get().y },
  ]);

  return { gesture, knobTransform };
}
