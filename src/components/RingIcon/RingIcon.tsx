import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Canvas, Path } from '@shopify/react-native-skia';

import { Sprite } from '@engine/ui/Sprite/Sprite';

import { ICON_SHEET } from '@/components/BarIcon';
import { BLINK } from '@/constants/blink';
import { getTaperedArcPath } from '@/utils/getTaperedArcPath';
import { type AlertLevels, isAlertLevel } from '@/utils/isAlertLevel';
import { useAnimatedArc } from './useAnimatedArc';

const SIZE = 66; // dp
const CIRCLE_SIZE = 42; // dp
const RING_START_WIDTH = 2.5; // dp
const RING_END_WIDTH = 10; // dp
const BORDER_WIDTH = 2; // dp
const ICON_SCALE = 0.6;

type RingIconProps = AlertLevels & {
  column: number; // of `ICON_SHEET`
  color: string;
  progress: number; // 0–1
  scale?: number;
  isBlinking?: boolean; // the icon
  isSteady?: boolean;
};

export function RingIcon({
  column,
  color,
  progress,
  scale = 1,
  isBlinking,
  isSteady,
  ...levels
}: RingIconProps) {
  const size = SIZE * scale;
  const circleSize = CIRCLE_SIZE * scale;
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
        <Canvas style={StyleSheet.absoluteFill}>
          <Path
            path={trackPath}
            style="stroke"
            strokeWidth={BORDER_WIDTH * 2 * scale}
            color="#ffffff"
          />
          <Path path={trackPath} color="#0b2a45" />
          <Path path={fillPath} color={color} />
        </Canvas>
      </Animated.View>
      <Animated.View
        style={[
          styles.circle,
          { width: circleSize, height: circleSize, borderRadius: circleSize / 2 },
          isBlinking && BLINK,
        ]}
      >
        <Sprite sheet={ICON_SHEET} column={column} scale={ICON_SCALE * scale} />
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
    boxShadow: '0 3px 5px rgba(0, 0, 0, 0.5)',
  },
});
