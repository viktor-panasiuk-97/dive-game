import { StyleSheet, View } from 'react-native';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { ICON_COLUMNS } from '@/components/BarIcon';
import { FILL_COLORS } from '@/components/ProgressBar';
import { RingIcon } from '@/components/RingIcon';
import {
  AIR_CAPACITY,
  GASOLINE_CAPACITY,
  type GameEntities,
  TRUNK_CAPACITY,
} from '@/game/entities';
import { getTrunkLoad } from '@/utils/getTrunkLoad';

const GAUGE_SCALE = 0.65;

type BargeGaugesProps = {
  loop: GameLoop<GameEntities>;
};

const selectLitres = ({ entities }: GameLoop<GameEntities>) => Math.ceil(entities.gasoline);
const selectKilograms = ({ entities }: GameLoop<GameEntities>) => Math.ceil(entities.air);
const selectLoad = ({ entities }: GameLoop<GameEntities>) => getTrunkLoad(entities.trunk);

/** Gasoline, air and trunk load of the submarine as ring icons. */
export function BargeGauges({ loop }: BargeGaugesProps) {
  const litres = useLoopValue(loop, selectLitres);
  const kilograms = useLoopValue(loop, selectKilograms);
  const load = useLoopValue(loop, selectLoad);

  return (
    <View style={styles.row}>
      <RingIcon
        scale={GAUGE_SCALE}
        column={ICON_COLUMNS.gasoline}
        color={FILL_COLORS.gasoline}
        progress={litres / GASOLINE_CAPACITY}
      />
      <RingIcon
        scale={GAUGE_SCALE}
        column={ICON_COLUMNS.air}
        color={FILL_COLORS.air}
        progress={kilograms / AIR_CAPACITY}
      />
      <RingIcon
        scale={GAUGE_SCALE}
        column={ICON_COLUMNS.capacity}
        color={FILL_COLORS.capacity}
        progress={load / TRUNK_CAPACITY}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 6, // dp
  },
});
