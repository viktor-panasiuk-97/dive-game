import { memo } from 'react';
import { StyleSheet } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import { Canvas, Path } from '@shopify/react-native-skia';

export const DISABLED_COLOR = '#9e9e9e';
const DISABLED_TRACK_COLOR = '#616161';

type RingProps = {
  trackPath: string;
  fillPath: SharedValue<string>;
  borderWidth: number; // dp
  color: string;
  isDisabled?: boolean;
};

/** Track and fill of the ring. The fill moves on the UI thread, so a new progress doesn't re-render it. */
export const Ring = memo(function Ring({
  trackPath,
  fillPath,
  borderWidth,
  color,
  isDisabled,
}: RingProps) {
  return (
    <Canvas style={StyleSheet.absoluteFill}>
      <Path path={trackPath} style="stroke" strokeWidth={borderWidth * 2} color="#ffffff" />
      <Path path={trackPath} color={isDisabled ? DISABLED_TRACK_COLOR : '#0b2a45'} />
      <Path path={fillPath} color={isDisabled ? DISABLED_COLOR : color} />
    </Canvas>
  );
});
