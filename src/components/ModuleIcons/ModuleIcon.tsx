import { type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { Canvas, Group } from '@shopify/react-native-skia';

import { RING_ICON_CIRCLE_SIZE, RingIcon } from '@/components/RingIcon';

const SCALE = 0.7; // of the health icon
const GLYPH_BOX = 24; // the glyphs are drawn in this box
const GLYPH_SIZE = 18; // dp
const RING_COLOR = '#e53935';

export const MODULE_CIRCLE_SIZE = RING_ICON_CIRCLE_SIZE * SCALE; // dp

type ModuleIconProps = {
  progress: number; // 0–1
  isDisabled: boolean;
  isBlinking?: boolean;
  background?: ReactNode;
  children: ReactNode;
};

export function ModuleIcon({ children, ...ring }: ModuleIconProps) {
  return (
    <RingIcon {...ring} color={RING_COLOR} scale={SCALE}>
      <Canvas style={styles.glyph}>
        <Group transform={[{ scale: GLYPH_SIZE / GLYPH_BOX }]}>{children}</Group>
      </Canvas>
    </RingIcon>
  );
}

const styles = StyleSheet.create({
  glyph: {
    width: GLYPH_SIZE,
    height: GLYPH_SIZE,
  },
});
