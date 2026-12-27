import { Circle, Path } from '@shopify/react-native-skia';

const SWEEP_PATH = 'M12 12L19 5';
const STROKE_WIDTH = 2; // of the 24 px icon

type RadarGlyphProps = {
  color: string;
};

export function RadarGlyph({ color }: RadarGlyphProps) {
  return (
    <>
      <Circle cx={12} cy={12} r={10} style="stroke" strokeWidth={STROKE_WIDTH} color={color} />
      <Circle cx={12} cy={12} r={5} style="stroke" strokeWidth={STROKE_WIDTH} color={color} />
      <Path path={SWEEP_PATH} style="stroke" strokeWidth={STROKE_WIDTH} color={color} />
      <Circle cx={8} cy={16} r={2} color={color} />
    </>
  );
}
