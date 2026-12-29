import { type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Sprite } from '@engine/ui/Sprite/Sprite';

import { ICON_SHEET } from '@/components/BarIcon';
import { BLINK } from '@/constants/blink';
import { getTaperedArcPath } from '@/utils/getTaperedArcPath';
import { type AlertLevels, isAlertLevel } from '@/utils/isAlertLevel';
import { DISABLED_COLOR, Ring } from './Ring';
import { useAnimatedArc } from './useAnimatedArc';

const SIZE = 66; // dp
export const RING_ICON_CIRCLE_SIZE = 42; // dp
const RING_START_WIDTH = 2.5; // dp
const RING_END_WIDTH = 10; // dp
const BORDER_WIDTH = 2; // dp
const ICON_SCALE = 0.6;

type RingIconContent =
  | { column: number; children?: never } // of `ICON_SHEET`
  | { column?: never; children: ReactNode };

type RingIconProps = AlertLevels &
  RingIconContent & {
    color: string;
    progress: number; // 0–1
    scale?: number;
    isBlinking?: boolean; // the icon
    isSteady?: boolean;
    isDisabled?: boolean; // greys it out
    background?: ReactNode; // behind the icon, clipped to the circle
  };

export function RingIcon({
  column,
  children,
  color,
  progress,
  scale = 1,
  isBlinking,
  isSteady,
  isDisabled,
  background,
  ...levels
}: RingIconProps) {
  const size = SIZE * scale;
  const circleSize = RING_ICON_CIRCLE_SIZE * scale;
  const ring = {
    center: size / 2,
    innerRadius: circleSize / 2,
    startWidth: RING_START_WIDTH * scale,
    endWidth: RING_END_WIDTH * scale,
  };
  const trackPath = getTaperedArcPath({ ...ring, progress: 1 });
  const fillPath = useAnimatedArc({ ...ring, progress }, isSteady);
  const isAlert = isAlertLevel(progress, levels);

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View style={[StyleSheet.absoluteFill, isAlert && BLINK]}>
        <Ring
          trackPath={trackPath}
          fillPath={fillPath}
          borderWidth={BORDER_WIDTH * scale}
          color={color}
          isDisabled={isDisabled}
        />
      </Animated.View>
      <Animated.View
        style={[
          styles.circle,
          { width: circleSize, height: circleSize, borderRadius: circleSize / 2 },
          isDisabled && styles.disabledCircle,
          isBlinking && BLINK,
        ]}
      >
        {background}
        {column === undefined ? (
          children
        ) : (
          <Sprite sheet={ICON_SHEET} column={column} scale={ICON_SCALE * scale} />
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    boxShadow: '0 3px 5px rgba(0, 0, 0, 0.5)',
  },
  disabledCircle: {
    backgroundColor: DISABLED_COLOR,
  },
});
