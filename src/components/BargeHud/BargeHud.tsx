import { StyleSheet, View } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import { LeaveButton } from '@/components/LeaveButton';
import { UnloadPopups } from '@/components/UnloadPopups';
import { WorldAnchor } from '@/components/WorldAnchor';
import { getBargeRect, getBargeTop, getWaterlineY } from '@/game/draw/barge';
import type { GameEntities } from '@/game/entities';
import { BargeGauges } from './BargeGauges';

type BargeHudProps = {
  loop: GameLoop<GameEntities>;
  onLeavePress: () => void;
};

const getBargePoint = (entities: GameEntities) => {
  const { boat } = entities;
  const barge = getBargeRect(entities, boat.config.size);

  return { x: barge.x + barge.width / 2, y: getBargeTop(entities, boat.config) };
};

const getBargeLeftPoint = (entities: GameEntities) => ({
  x: getBargeRect(entities, entities.boat.config.size).x,
  y: getWaterlineY(entities),
});

export function BargeHud({ loop, onLeavePress }: BargeHudProps) {
  return (
    <View style={styles.root}>
      <View style={styles.readouts}>
        <WorldAnchor loop={loop} getPoint={getBargePoint}>
          <UnloadPopups loop={loop} />
          <BargeGauges loop={loop} />
        </WorldAnchor>
      </View>
      <WorldAnchor loop={loop} getPoint={getBargeLeftPoint} pressable>
        <LeaveButton loop={loop} onPress={onLeavePress} />
      </WorldAnchor>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    pointerEvents: 'box-none',
  },
  readouts: {
    ...StyleSheet.absoluteFill,
    pointerEvents: 'none',
  },
});
