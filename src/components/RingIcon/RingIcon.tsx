import { StyleSheet, View } from 'react-native';
import { Canvas, Path } from '@shopify/react-native-skia';

import { Sprite } from '@engine/ui/Sprite/Sprite';

import { ICON_SHEET } from '@/components/BarIcon';
import { getTaperedArcPath } from '@/utils/getTaperedArcPath';

const SIZE = 66; // dp
const CIRCLE_SIZE = 42; // dp
const RING_START_WIDTH = 2.5; // dp
const RING_END_WIDTH = 10; // dp
const BORDER_WIDTH = 2; // dp
const ICON_SCALE = 0.6;

type RingIconProps = {
  column: number; // of `ICON_SHEET`
  color: string;
  progress: number; // 0–1
  scale?: number;
};

export function RingIcon({ column, color, progress, scale = 1 }: RingIconProps) {
  const size = SIZE * scale;
  const circleSize = CIRCLE_SIZE * scale;
  const ring = {
    center: size / 2,
    innerRadius: circleSize / 2,
    startWidth: RING_START_WIDTH * scale,
    endWidth: RING_END_WIDTH * scale,
  };
  const trackPath = getTaperedArcPath({ ...ring, progress: 1 });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Path
          path={trackPath}
          style="stroke"
          strokeWidth={BORDER_WIDTH * 2 * scale}
          color="#ffffff"
        />
        <Path path={trackPath} color="#0b2a45" />
        {progress > 0 && (
          <Path
            path={getTaperedArcPath({ ...ring, progress: Math.min(progress, 1) })}
            color={color}
          />
        )}
      </Canvas>
      <View
        style={[
          styles.circle,
          { width: circleSize, height: circleSize, borderRadius: circleSize / 2 },
        ]}
      >
        <Sprite sheet={ICON_SHEET} column={column} scale={ICON_SCALE * scale} />
      </View>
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
