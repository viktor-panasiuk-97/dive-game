import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

const ARROW_WIDTH = 48; // dp
const ARROW_HEIGHT = 32; // dp
const ARROW_OVERLAP = 10; // dp, the tip touches the button border

export type ArrowSide = 'left' | 'right' | 'top' | 'bottom';

const ROTATIONS: Record<ArrowSide, string> = {
  left: '0deg',
  right: '180deg',
  top: '90deg',
  bottom: '-90deg',
};

type IntroArrowProps = {
  /** Side of the target the arrow is on. */
  side: ArrowSide;
};

/** A bouncing arrow beside the parent, pointing at it. */
export function IntroArrow({ side }: IntroArrowProps) {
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

  const away = side === 'left' || side === 'top' ? shift : Animated.multiply(shift, -1);
  const move = side === 'left' || side === 'right' ? { translateX: away } : { translateY: away };

  return (
    <View style={[styles.slot, styles[side]]}>
      <Animated.Image
        source={require('@assets/images/ui/intro_arrow.webp')}
        style={[styles.arrow, { transform: [move, { rotate: ROTATIONS[side] }] }]}
        fadeDuration={0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  slot: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
  },
  left: {
    top: 0,
    bottom: 0,
    left: ARROW_OVERLAP - ARROW_WIDTH,
  },
  right: {
    top: 0,
    bottom: 0,
    right: ARROW_OVERLAP - ARROW_WIDTH,
  },
  top: {
    left: 0,
    right: 0,
    top: ARROW_OVERLAP - ARROW_WIDTH,
    height: ARROW_WIDTH, // a turned arrow is as tall as it is wide
  },
  bottom: {
    left: 0,
    right: 0,
    bottom: ARROW_OVERLAP - ARROW_WIDTH,
    height: ARROW_WIDTH,
  },
  arrow: {
    width: ARROW_WIDTH,
    height: ARROW_HEIGHT,
  },
});
