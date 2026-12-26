import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { useBargeAnchor } from './useBargeAnchor';

const WIDTH = 240; // dp

type UnloadAnchorProps = {
  loop: GameLoop<GameEntities>;
  height: number; // dp
  children: ReactNode;
};

/** Keeps its children above the barge. */
export function UnloadAnchor({ loop, height, children }: UnloadAnchorProps) {
  const { left, top } = useBargeAnchor(loop, height);

  return <View style={[styles.root, { left: left - WIDTH / 2, top }]}>{children}</View>;
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    width: WIDTH,
    alignItems: 'center',
  },
});
