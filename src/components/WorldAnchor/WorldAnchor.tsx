import type { ReactNode } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { type GetWorldPoint, useWorldAnchor } from './useWorldAnchor';

const WIDTH = 240; // dp

type WorldAnchorProps = {
  loop: GameLoop<GameEntities>;
  getPoint: GetWorldPoint;
  children: ReactNode;
  pressable?: boolean;
};

/** Keeps its children above a point of the world. */
export function WorldAnchor({ loop, getPoint, children, pressable = false }: WorldAnchorProps) {
  const offset = useWorldAnchor(loop, getPoint, !pressable);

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
    pointerEvents: 'box-none',
  },
  content: {
    position: 'absolute',
    bottom: 0,
    left: -WIDTH / 2,
    width: WIDTH,
    alignItems: 'center',
    pointerEvents: 'box-none',
  },
});
