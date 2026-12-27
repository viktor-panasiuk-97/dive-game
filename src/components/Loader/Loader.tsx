import { LinearGradient } from 'expo-linear-gradient';
import { ActivityIndicator, StyleSheet } from 'react-native';

const GRADIENT_COLORS = ['#0b2239', '#020812'] as const;

export function Loader() {
  return (
    <LinearGradient colors={GRADIENT_COLORS} style={styles.root}>
      <ActivityIndicator size="large" color="#ffffff" />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
