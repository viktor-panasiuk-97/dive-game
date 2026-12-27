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

const getBargePoint = ({ map, boat }: GameEntities) => {
  const barge = getBargeRect(map, boat.config.size);

  return { x: barge.x + barge.width / 2, y: getBargeTop(map, boat.config) };
};

const getBargeLeftPoint = ({ map, boat }: GameEntities) => ({
  x: getBargeRect(map, boat.config.size).x,
  y: getWaterlineY(map),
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
