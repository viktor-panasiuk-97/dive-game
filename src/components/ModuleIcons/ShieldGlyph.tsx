import { Path } from '@shopify/react-native-skia';

const SHIELD_PATH = 'M12 2L20 5V11C20 16.5 16.5 20.5 12 22C7.5 20.5 4 16.5 4 11V5Z';

type ShieldGlyphProps = {
  color: string;
};

export function ShieldGlyph({ color }: ShieldGlyphProps) {
  return <Path path={SHIELD_PATH} color={color} />;
}
