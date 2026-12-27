import { StyleSheet, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';

import { Sprite } from '@engine/ui/Sprite/Sprite';

import { CONTROLS_COLUMNS, CONTROLS_SHEET } from '@/constants/controlsSheet';
import { type Direction, useDirectionPad } from './useDirectionPad';

const PAD_SIZE = 140; // dp
const KNOB_SIZE = PAD_SIZE * (224 / 512); // dp
const KNOB_TRAVEL = (PAD_SIZE - KNOB_SIZE) / 2; // dp

type DirectionPadProps = {
  onDirectionChange?: (direction: Direction) => void;
};

export function DirectionPad({ onDirectionChange }: DirectionPadProps) {
  const { gesture, knobStyle } = useDirectionPad(PAD_SIZE / 2, KNOB_TRAVEL, onDirectionChange);

  return (
    <GestureDetector gesture={gesture}>
      <View style={styles.pad} collapsable={false}>
        <Sprite
          sheet={CONTROLS_SHEET}
          column={CONTROLS_COLUMNS.padBase}
          scale={PAD_SIZE / CONTROLS_SHEET.cellWidth!}
        />
        <Animated.View style={[styles.knob, knobStyle]}>
          <Sprite
            sheet={CONTROLS_SHEET}
            column={CONTROLS_COLUMNS.padKnob}
            scale={KNOB_SIZE / CONTROLS_SHEET.cellWidth!}
          />
        </Animated.View>
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  pad: {
    width: PAD_SIZE,
    height: PAD_SIZE,
  },
  knob: {
    position: 'absolute',
    top: KNOB_TRAVEL,
    left: KNOB_TRAVEL,
  },
});
