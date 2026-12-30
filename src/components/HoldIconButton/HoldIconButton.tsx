import { ImpactFeedbackStyle } from 'expo-haptics';
import { StyleSheet, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';

import { Sprite } from '@engine/ui/Sprite/Sprite';

import { CONTROLS_COLUMNS, CONTROLS_SHEET } from '@/constants/controlsSheet';
import { useHoldButton } from '@/hooks/useHoldButton';

const DEFAULT_SIZE = 56; // dp

type HoldIconButtonProps = {
  icon: keyof typeof CONTROLS_COLUMNS;
  size?: number;
  onPressedChange: (pressed: boolean) => void;
};

/** Round game control that stays pressed while a finger is on it, also while others are held. */
export function HoldIconButton({
  icon,
  size = DEFAULT_SIZE,
  onPressedChange,
}: HoldIconButtonProps) {
  const { pressed, gesture } = useHoldButton(onPressedChange, ImpactFeedbackStyle.Light);

  return (
    <GestureDetector gesture={gesture}>
      <View style={pressed && styles.pressed} collapsable={false}>
        <Sprite
          sheet={CONTROLS_SHEET}
          column={CONTROLS_COLUMNS[icon]}
          scale={size / CONTROLS_SHEET.cellWidth!}
        />
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
});
