import { StyleSheet, View } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import { UnloadPopups } from '@/components/UnloadPopups';
import { WorldAnchor } from '@/components/WorldAnchor';
import { getBargeRect, getBargeTop } from '@/game/draw/barge';
import type { GameEntities } from '@/game/entities';
import { BargeGauges } from './BargeGauges';

type BargeHudProps = {
  loop: GameLoop<GameEntities>;
};

const getBargePoint = ({ map }: GameEntities) => {
  const barge = getBargeRect(map);

  return { x: barge.x + barge.width / 2, y: getBargeTop(map) };
};

export function BargeHud({ loop }: BargeHudProps) {
  return (
    <View style={styles.root}>
      <WorldAnchor loop={loop} getPoint={getBargePoint}>
        <UnloadPopups loop={loop} />
        <BargeGauges loop={loop} />
      </WorldAnchor>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    pointerEvents: 'none',
  },
});
