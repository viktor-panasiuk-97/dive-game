import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

const BASE_COLORS = ['#b8b8b8', '#ffffff'] as const;
const LEFT = { x: 0, y: 0 };
const RIGHT = { x: 1, y: 0 };

type StatBarProps = {
  base: number; // 0..1
  total: number; // 0..1
};

export function StatBar({ base, total }: StatBarProps) {
  return (
    <View style={styles.track}>
      <LinearGradient
        colors={BASE_COLORS}
        start={LEFT}
        end={RIGHT}
        style={{ width: `${base * 100}%` }}
      />
      <View style={[styles.upgrade, { width: `${(total - base) * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    height: 4, // dp
    borderRadius: 2, // dp
    overflow: 'hidden',
    backgroundColor: 'rgba(128, 128, 128, 0.45)',
  },
  upgrade: {
    backgroundColor: '#4cd964',
  },
});
