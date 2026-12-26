import { StyleSheet, View } from 'react-native';

import { clamp } from '@engine/math/clamp';

const BAR_WIDTH = 140; // dp
const BAR_HEIGHT = 14; // dp

const FILL_COLORS = {
  gasoline: '#e53935',
  air: '#1e88e5',
  capacity: '#fb8c00',
};

type ProgressBarProps = {
  variant: keyof typeof FILL_COLORS;
  progress: number; // 0–1
};

export function ProgressBar({ variant, progress }: ProgressBarProps) {
  return (
    <View style={styles.track}>
      <View
        style={[
          styles.fill,
          { backgroundColor: FILL_COLORS[variant], width: `${clamp(progress, 0, 1) * 100}%` },
        ]}
      >
        <View style={styles.gloss} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: BAR_WIDTH,
    height: BAR_HEIGHT,
    borderRadius: BAR_HEIGHT / 2,
    borderWidth: 2, // dp
    borderColor: '#ffffff',
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    overflow: 'hidden',
    boxShadow: '0 3px 5px rgba(0, 0, 0, 0.5), inset 0 2px 4px rgba(0, 0, 0, 0.6)',
  },
  fill: {
    height: '100%',
    borderRadius: BAR_HEIGHT / 2,
    boxShadow: 'inset 0 -3px 3px rgba(0, 0, 0, 0.35)',
  },
  gloss: {
    position: 'absolute',
    top: 1, // dp
    left: 4, // dp
    right: 4, // dp
    height: 3, // dp
    borderRadius: 2, // dp
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
  },
});
