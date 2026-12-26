import { StyleSheet, View } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { selectAirPercent, selectGasolinePercent, selectTrunkPercent } from '@/game/selectors';
import { BargeGauge } from './BargeGauge';

type BargeGaugesProps = {
  loop: GameLoop<GameEntities>;
};

/** Gasoline, air and trunk load of the submarine as ring icons. */
export function BargeGauges({ loop }: BargeGaugesProps) {
  return (
    <View style={styles.row}>
      <BargeGauge loop={loop} variant="gasoline" selectPercent={selectGasolinePercent} />
      <BargeGauge loop={loop} variant="air" selectPercent={selectAirPercent} />
      <BargeGauge loop={loop} variant="capacity" selectPercent={selectTrunkPercent} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 6, // dp
  },
});
