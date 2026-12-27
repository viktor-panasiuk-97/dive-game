import { memo } from 'react';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { Canvas, LinearGradient, Rect, vec } from '@shopify/react-native-skia';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { useHeatStyle } from './useHeatStyle';

const HEAT_COLOR = '#ff1f1f';
const CLEAR_COLOR = '#ff1f1f00';
const EDGE = 0.2; // part of the circle the fill fades out over

type HeatFillProps = {
  loop: GameLoop<GameEntities>;
  size: number; // dp
};

/** The gradient is drawn once and only moved. */
export const HeatFill = memo(function HeatFill({ loop, size }: HeatFillProps) {
  const height = size * (1 + EDGE);
  const slide = useHeatStyle(loop, size, height);

  return (
    <Animated.View style={[styles.fill, { height }, slide]}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Rect x={0} y={0} width={size} height={height}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(0, size * EDGE)}
            colors={[CLEAR_COLOR, HEAT_COLOR]}
          />
        </Rect>
      </Canvas>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  fill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
});
