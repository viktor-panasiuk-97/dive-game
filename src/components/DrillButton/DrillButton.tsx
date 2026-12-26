import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';

import drillOff from '@assets/images/ui/drill_btn/drill_off.webp';
import drillOn from '@assets/images/ui/drill_btn/drill_on.webp';

const BUTTON_SIZE = 106; // dp

type DrillButtonProps = {
  onPressedChange: (pressed: boolean) => void;
};

/** Stays pressed while a finger is on it. */
export function DrillButton({ onPressedChange }: DrillButtonProps) {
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

  return (
    <GestureDetector gesture={gesture}>
      <View collapsable={false}>
        <Image source={pressed ? drillOn : drillOff} style={styles.image} fadeDuration={0} />
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  image: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
  },
});
