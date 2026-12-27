import type { ReactNode } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, { type CSSAnimationProperties } from 'react-native-reanimated';

import { SPRITE_SOURCES } from '@/game/spriteSources';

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

type UpgradePreviewProps = {
  name: string;
  sprite: keyof typeof SPRITE_SOURCES;
  /** Drawn centered over the image. */
  overlay?: ReactNode;
};

export function UpgradePreview({ name, sprite, overlay }: UpgradePreviewProps) {
  return (
    <View style={styles.root}>
      <Animated.View style={FLOAT}>
        <Image source={SPRITE_SOURCES[sprite].source} style={styles.image} resizeMode="contain" />
        <View style={styles.overlay}>{overlay}</View>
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
