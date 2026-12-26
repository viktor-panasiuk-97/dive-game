import type { ReactNode } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { useBargeAnchor } from './useBargeAnchor';

const WIDTH = 240; // dp

type BargeAnchorProps = {
  loop: GameLoop<GameEntities>;
  children: ReactNode;
};

/** Keeps its children above the barge. */
export function BargeAnchor({ loop, children }: BargeAnchorProps) {
  const offset = useBargeAnchor(loop);

  return (
    <Animated.View style={[styles.point, { transform: offset.getTranslateTransform() }]}>
      <View style={styles.content}>{children}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  point: {
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  content: {
    position: 'absolute',
    bottom: 0,
    left: -WIDTH / 2,
    width: WIDTH,
    alignItems: 'center',
  },
});
