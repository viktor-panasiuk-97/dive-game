import { StyleSheet, View } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import { UnloadPopups } from '@/components/UnloadPopups';
import type { GameEntities } from '@/game/entities';
import { BargeAnchor } from './BargeAnchor';
import { BargeGauges } from './BargeGauges';

type BargeHudProps = {
  loop: GameLoop<GameEntities>;
};

export function BargeHud({ loop }: BargeHudProps) {
  return (
    <View style={styles.root}>
      <BargeAnchor loop={loop}>
        <UnloadPopups loop={loop} />
        <BargeGauges loop={loop} />
      </BargeAnchor>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    pointerEvents: 'none',
  },
});
