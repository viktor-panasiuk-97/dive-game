import { StyleSheet, Text } from 'react-native';
import Animated from 'react-native-reanimated';

import { BLINK } from '@/constants/blink';

type WarningBannerProps = {
  text: string;
};

export function WarningBanner({ text }: WarningBannerProps) {
  return (
    <Animated.View style={[styles.box, BLINK]}>
      <Text style={styles.text}>{text}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 2, // dp
    borderColor: '#ff3b30',
    borderRadius: 8, // dp
    paddingHorizontal: 12, // dp
    paddingVertical: 4, // dp
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  text: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ff3b30',
  },
});
