import { StyleSheet, View } from 'react-native';
import Animated, { type CSSTransitionProperties } from 'react-native-reanimated';

import { BarIcon } from '@/components/BarIcon';
import { BLINK } from '@/constants/blink';
import { UPDATE_INTERVAL } from '@/hooks/useThrottledLoopValue';
import { type AlertLevels, isAlertLevel } from '@/utils/isAlertLevel';

export const ROW_MAX_WIDTH = 162; // dp
const BAR_HEIGHT = 14; // dp
const BAR_BORDER = 2; // dp
const ICON_OVERLAP = 8; // dp

// As long as the loop values are throttled, so a steady drain moves without stops.
const SLIDE: CSSTransitionProperties = {
  transitionProperty: 'transform',
  transitionDuration: UPDATE_INTERVAL,
  transitionTimingFunction: 'linear',
};

export const FILL_COLORS = {
  gasoline: '#e53935',
  air: '#1e88e5',
  capacity: '#fb8c00',
};

type ProgressBarProps = AlertLevels & {
  variant: keyof typeof FILL_COLORS;
  progress: number; // 0–1
  isDropping?: boolean;
};

export function ProgressBar({ variant, progress, isDropping, ...levels }: ProgressBarProps) {
  const isBlinking = isAlertLevel(progress, levels);
  const offset = `${(Math.min(progress, 1) - 1) * 100}%` as const;
  // An empty fill still reaches past the icon, so it slides further under it.
  const hide = progress > 0 ? 0 : -ICON_OVERLAP;

  return (
    <View style={styles.row}>
      <BarIcon variant={variant} isBlinking={isDropping} />
      <Animated.View style={[styles.track, isBlinking && BLINK]}>
        <View style={styles.span}>
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              SLIDE,
              { transform: [{ translateX: offset }, { translateX: hide }] },
            ]}
          >
            <View style={[styles.fill, { backgroundColor: FILL_COLORS[variant] }]}>
              <View style={styles.gloss} />
            </View>
          </Animated.View>
        </View>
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
    right: 0,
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
