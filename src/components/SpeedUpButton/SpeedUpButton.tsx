import { Image, StyleSheet } from 'react-native';

import speedUpOff from '@assets/images/ui/speedup_btn/speedup_2_off.webp';

const BUTTON_SIZE = 64; // dp

export function SpeedUpButton() {
  return <Image source={speedUpOff} style={styles.image} fadeDuration={0} />;
}

const styles = StyleSheet.create({
  image: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
  },
});
