import { ImpactFeedbackStyle } from 'expo-haptics';
import { Image, StyleSheet, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';

import speedUpOff from '@assets/images/ui/speedup_btn/speedup_2_off.webp';
import speedUpOn from '@assets/images/ui/speedup_btn/speedup_2_on.webp';
import { useHoldButton } from '@/hooks/useHoldButton';

const BUTTON_SIZE = 64; // dp

type SpeedUpButtonProps = {
  onPressedChange: (pressed: boolean) => void;
};

/** Stays pressed while a finger is on it. */
export function SpeedUpButton({ onPressedChange }: SpeedUpButtonProps) {
  const { pressed, gesture } = useHoldButton(onPressedChange, ImpactFeedbackStyle.Light);

  return (
    <GestureDetector gesture={gesture}>
      <View collapsable={false}>
        <Image source={pressed ? speedUpOn : speedUpOff} style={styles.image} fadeDuration={0} />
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
