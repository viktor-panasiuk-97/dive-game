import { StyleSheet, View } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { BargeLeaveButton } from './BargeLeaveButton';
import { BargeReadouts } from './BargeReadouts';

type BargeHudProps = {
  loop: GameLoop<GameEntities>;
  onLeavePress: () => void;
};

export function BargeHud({ loop, onLeavePress }: BargeHudProps) {
  return (
    <View style={styles.root}>
      <BargeReadouts loop={loop} />
      <BargeLeaveButton loop={loop} onPress={onLeavePress} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    pointerEvents: 'box-none',
  },
});
