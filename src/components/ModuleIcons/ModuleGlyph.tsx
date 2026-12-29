import { type ComponentType, memo } from 'react';
import { StyleSheet } from 'react-native';
import { Canvas, Group } from '@shopify/react-native-skia';

const GLYPH_BOX = 24; // the glyphs are drawn in this box
const GLYPH_SIZE = 18; // dp
const GLYPH_COLOR = '#0b2a45';
const DISABLED_GLYPH_COLOR = '#616161';

type ModuleGlyphProps = {
  Glyph: ComponentType<{ color: string }>;
  isDisabled: boolean;
};

export const ModuleGlyph = memo(function ModuleGlyph({ Glyph, isDisabled }: ModuleGlyphProps) {
  return (
    <Canvas style={styles.glyph}>
      <Group transform={[{ scale: GLYPH_SIZE / GLYPH_BOX }]}>
        <Glyph color={isDisabled ? DISABLED_GLYPH_COLOR : GLYPH_COLOR} />
      </Group>
    </Canvas>
  );
});

const styles = StyleSheet.create({
  glyph: {
    width: GLYPH_SIZE,
    height: GLYPH_SIZE,
  },
});
