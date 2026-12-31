import { ImpactFeedbackStyle } from 'expo-haptics';
import { StyleSheet } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated, { type CSSAnimationProperties } from 'react-native-reanimated';

import { Sprite } from '@engine/ui/Sprite/Sprite';

import { CONTROLS_COLUMNS, CONTROLS_SHEET } from '@/constants/controlsSheet';
import { useHoldButton } from '@/hooks/useHoldButton';

const DEFAULT_SIZE = 56; // dp

const SPIN: CSSAnimationProperties = {
  animationName: {
    from: { transform: [{ rotate: '0deg' }] },
    to: { transform: [{ rotate: '360deg' }] },
  },
  animationDuration: 1200, // ms
  animationIterationCount: 'infinite',
  animationTimingFunction: 'linear',
};

type HoldIconButtonProps = {
  icon: keyof typeof CONTROLS_COLUMNS;
  size?: number;
  spinsWhenPressed?: boolean;
  onPressedChange: (pressed: boolean) => void;
};

/** Round game control that stays pressed while a finger is on it, also while others are held. */
export function HoldIconButton({
  icon,
  size = DEFAULT_SIZE,
  spinsWhenPressed,
  onPressedChange,
}: HoldIconButtonProps) {
  const { pressed, gesture } = useHoldButton(onPressedChange, ImpactFeedbackStyle.Light);

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        style={[pressed && styles.pressed, pressed && spinsWhenPressed && SPIN]}
        collapsable={false}
      >
        <Sprite
          sheet={CONTROLS_SHEET}
          column={CONTROLS_COLUMNS[icon]}
          scale={size / CONTROLS_SHEET.cellWidth!}
        />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
});
