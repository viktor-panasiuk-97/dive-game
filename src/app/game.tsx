import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { NavButton } from '@/components';

export default function Game() {
  return (
    <LinearGradient colors={['#e1f5fe', '#81d4fa']} style={styles.root}>
      <View style={styles.nav}>
        <NavButton variant="home" />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nav: {
    position: 'absolute',
    top: 16, // dp
    left: 16, // dp
  },
});
