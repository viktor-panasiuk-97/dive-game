import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, { type CSSAnimationProperties } from 'react-native-reanimated';

import { SubmarineDrill } from '@/components/SubmarineDrill';
import { SUBMARINES, type Submarine } from '@/constants/submarines';
import { SPRITE_SOURCES } from '@/game/spriteSources';

const DRILL_SCALE = 1; // dp per sheet px, as the body image is 200 dp high
const WAVE_HEIGHT = 4; // dp each way

const FLOAT: CSSAnimationProperties = {
  animationName: {
    from: { transform: [{ translateY: -WAVE_HEIGHT }] },
    to: { transform: [{ translateY: WAVE_HEIGHT }] },
  },
  animationDuration: 1800, // ms
  animationTimingFunction: 'ease-in-out',
  animationIterationCount: 'infinite',
  animationDirection: 'alternate',
};

type SubmarinePreviewProps = {
  submarine: Submarine;
};

export function SubmarinePreview({ submarine }: SubmarinePreviewProps) {
  const { name, sprite } = SUBMARINES[submarine];

  return (
    <View style={styles.root}>
      <Animated.View style={FLOAT}>
        <Image source={SPRITE_SOURCES[sprite].source} style={styles.image} resizeMode="contain" />
        <View style={styles.overlay}>
          <SubmarineDrill submarine={submarine} scale={DRILL_SCALE} />
        </View>
      </Animated.View>
      <Text style={styles.name}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    gap: 8, // dp
  },
  image: {
    width: 240, // dp
    height: 200, // dp
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});
