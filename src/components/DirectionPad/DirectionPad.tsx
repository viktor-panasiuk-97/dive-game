import { Canvas, Group, ImageSVG, useSVG } from '@shopify/react-native-skia';
import { StyleSheet, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';

import sonarBase from '@assets/images/ui/direction_pad/sonar_base.svg';
import sonarKnob from '@assets/images/ui/direction_pad/sonar_knob.svg';
import { type Direction, useDirectionPad } from './useDirectionPad';

const PAD_SIZE = 140; // dp
const BASE_VIEW_BOX = 512; // svg units
const KNOB_VIEW_BOX = 224; // svg units
const KNOB_OFFSET = (BASE_VIEW_BOX - KNOB_VIEW_BOX) / 2; // svg units
const KNOB_TRAVEL = (KNOB_OFFSET * PAD_SIZE) / BASE_VIEW_BOX; // dp

type DirectionPadProps = {
  onDirectionChange?: (direction: Direction) => void;
};

export function DirectionPad({ onDirectionChange }: DirectionPadProps) {
  const base = useSVG(sonarBase);
  const knob = useSVG(sonarKnob);
  const { gesture, knobTransform } = useDirectionPad(PAD_SIZE / 2, KNOB_TRAVEL, onDirectionChange);

  return (
    <GestureDetector gesture={gesture}>
      <View style={styles.pad} collapsable={false}>
        <Canvas style={styles.canvas}>
          <Group transform={[{ scale: PAD_SIZE / BASE_VIEW_BOX }]}>
            {base && <ImageSVG svg={base} />}
          </Group>
          <Group transform={knobTransform}>
            <Group transform={[{ scale: PAD_SIZE / BASE_VIEW_BOX }]}>
              {knob && <ImageSVG svg={knob} x={KNOB_OFFSET} y={KNOB_OFFSET} />}
            </Group>
          </Group>
        </Canvas>
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  pad: {
    width: PAD_SIZE,
    height: PAD_SIZE,
  },
  canvas: {
    flex: 1,
  },
});
