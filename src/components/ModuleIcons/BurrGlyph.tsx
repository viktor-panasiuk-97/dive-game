import { Path } from '@shopify/react-native-skia';

const BIT_PATH = 'M9 2H15V7H9Z M5 8H19L12 22Z';
const GROOVES_PATH = 'M7.5 13L16 10 M10 17.5L14 16';
const GROOVE_WIDTH = 1.5; // of the 24 px icon

type BurrGlyphProps = {
  color: string;
};

export function BurrGlyph({ color }: BurrGlyphProps) {
  return (
    <>
      <Path path={BIT_PATH} color={color} />
      <Path path={GROOVES_PATH} style="stroke" strokeWidth={GROOVE_WIDTH} color="#ffffff" />
    </>
  );
}
