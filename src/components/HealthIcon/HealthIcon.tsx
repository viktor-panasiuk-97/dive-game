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
const SUBMARINE_COLUMN = 0;

const RING = {
  center: SIZE / 2,
  innerRadius: CIRCLE_SIZE / 2,
  startWidth: RING_START_WIDTH,
  endWidth: RING_END_WIDTH,
};
const TRACK_PATH = getTaperedArcPath({ ...RING, progress: 1 });

type HealthIconProps = {
  progress: number; // 0–1
};

export function HealthIcon({ progress }: HealthIconProps) {
  return (
    <View style={styles.container}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Path path={TRACK_PATH} style="stroke" strokeWidth={BORDER_WIDTH * 2} color="#ffffff" />
        <Path path={TRACK_PATH} color="#0b2a45" />
        {progress > 0 && (
          <Path
            path={getTaperedArcPath({ ...RING, progress: Math.min(progress, 1) })}
            color="#1e88e5"
          />
        )}
      </Canvas>
      <View style={styles.circle}>
        <Sprite sheet={ICON_SHEET} column={SUBMARINE_COLUMN} scale={ICON_SCALE} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 3px 5px rgba(0, 0, 0, 0.5)',
  },
});
