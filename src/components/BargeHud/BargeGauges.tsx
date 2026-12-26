import { StyleSheet, View } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import {
  selectBoatAirPercent,
  selectBoatGasolinePercent,
  selectBoatTrunkPercent,
} from '@/game/selectors';
import { BargeGauge } from './BargeGauge';

type BargeGaugesProps = {
  loop: GameLoop<GameEntities>;
};

/** Gasoline, air and hold load of the boat as ring icons. */
export function BargeGauges({ loop }: BargeGaugesProps) {
  return (
    <View style={styles.row}>
      <BargeGauge loop={loop} variant="gasoline" selectPercent={selectBoatGasolinePercent} />
      <BargeGauge loop={loop} variant="air" selectPercent={selectBoatAirPercent} />
      <BargeGauge loop={loop} variant="capacity" selectPercent={selectBoatTrunkPercent} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 6, // dp
  },
});
