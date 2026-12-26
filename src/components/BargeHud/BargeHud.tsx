import { useState } from 'react';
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
  const [height, setHeight] = useState(0);

  return (
    <View style={styles.root} onLayout={(event) => setHeight(event.nativeEvent.layout.height)}>
      <BargeAnchor loop={loop} height={height}>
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
