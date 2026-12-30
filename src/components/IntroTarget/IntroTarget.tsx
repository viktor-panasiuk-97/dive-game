import { type ReactNode, useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import type { IntroStepId } from '@/constants/introSteps';
import { useShownIntroStep } from '@/hooks/useShownIntroStep';

const ARROW_WIDTH = 48; // dp
const ARROW_HEIGHT = 32; // dp
const ARROW_OVERLAP = 10; // dp, the tip touches the button border

type ArrowSide = 'left' | 'bottom';

type IntroTargetProps = {
  children: ReactNode;
  /** The step that points at the child. */
  step: IntroStepId;
  /** Side of the child the arrow is on. */
  side?: ArrowSide;
};

export function IntroTarget({ children, step, side = 'left' }: IntroTargetProps) {
  const active = useShownIntroStep().step?.id === step;

  return (
    <View>
      {children}
      {active && <IntroArrow side={side} />}
    </View>
  );
}

function IntroArrow({ side }: { side: ArrowSide }) {
  const [shift] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const move = (toValue: number) =>
      Animated.timing(shift, {
        toValue,
        duration: 400, // ms
        useNativeDriver: true,
      });
    const bounce = Animated.loop(Animated.sequence([move(-4), move(0)])); // dp
    bounce.start();
    return () => bounce.stop();
  }, [shift]);

  const transform =
    side === 'left'
      ? [{ translateX: shift }]
      : [{ translateY: Animated.multiply(shift, -1) }, { rotate: '-90deg' }];

  return (
    <View style={side === 'left' ? styles.left : styles.bottom}>
      <Animated.Image
        source={require('@assets/images/ui/intro_arrow.webp')}
        style={[styles.arrow, { transform }]}
        fadeDuration={0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  left: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: ARROW_OVERLAP - ARROW_WIDTH,
    justifyContent: 'center',
  },
  bottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: ARROW_OVERLAP - ARROW_WIDTH,
    height: ARROW_WIDTH, // the turned arrow is as tall as it is wide
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    width: ARROW_WIDTH,
    height: ARROW_HEIGHT,
  },
});
