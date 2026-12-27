import { Image, StyleSheet } from 'react-native';

import plus from '@assets/images/ui/plus.webp';

export function PlusSign() {
  return <Image source={plus} style={styles.root} fadeDuration={0} />;
}

const styles = StyleSheet.create({
  root: {
    width: 17, // dp
    height: 17, // dp
  },
});
