import { StyleSheet, View } from 'react-native';
import Animated, { type CSSAnimationProperties } from 'react-native-reanimated';

import { BarIcon } from '@/components/BarIcon';

const ROW_MAX_WIDTH = 162; // dp
const BAR_HEIGHT = 14; // dp
const BAR_BORDER = 2; // dp
const ICON_OVERLAP = 8; // dp
const LOW_PROGRESS = 0.15;

const BLINK: CSSAnimationProperties = {
  animationName: { from: { opacity: 1 }, to: { opacity: 0.2 } },
  animationDuration: 400, // ms
  animationIterationCount: 'infinite',
  animationDirection: 'alternate',
};

export const FILL_COLORS = {
  gasoline: '#e53935',
  air: '#1e88e5',
  capacity: '#fb8c00',
};

type ProgressBarProps = {
  variant: keyof typeof FILL_COLORS;
  progress: number; // 0–1
  blinksWhenLow?: boolean;
};

export function ProgressBar({ variant, progress, blinksWhenLow }: ProgressBarProps) {
  const isBlinking = blinksWhenLow && progress <= LOW_PROGRESS;
  const emptyShare = 1 - Math.min(progress, 1);

  return (
    <View style={styles.row}>
      <BarIcon variant={variant} />
      <Animated.View style={[styles.track, isBlinking && BLINK]}>
        {progress > 0 && (
          <View style={styles.span}>
            <View
              style={[
                styles.fill,
                { backgroundColor: FILL_COLORS[variant], right: `${emptyShare * 100}%` },
              ]}
            >
              <View style={styles.gloss} />
            </View>
          </View>
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flex: 1,
    maxWidth: ROW_MAX_WIDTH,
    flexDirection: 'row',
    alignItems: 'center',
  },
  track: {
    flex: 1,
    height: BAR_HEIGHT,
    borderRadius: BAR_HEIGHT / 2,
    borderWidth: BAR_BORDER,
    marginLeft: -ICON_OVERLAP,
    borderColor: '#ffffff',
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    overflow: 'hidden',
    boxShadow: '0 3px 5px rgba(0, 0, 0, 0.5), inset 0 2px 4px rgba(0, 0, 0, 0.6)',
  },
  span: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: ICON_OVERLAP,
    right: 0,
  },
  fill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: -ICON_OVERLAP,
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
