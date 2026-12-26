import { StyleSheet, View } from 'react-native';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { WorldAnchor } from '@/components/WorldAnchor';
import { type GameEntities, SUBMARINE_SIZE } from '@/game/entities';
import { getSubmarineBox } from '@/utils/getSubmarineBox';
import { PickupPopup } from './PickupPopup';

type PickupPopupsProps = {
  loop: GameLoop<GameEntities>;
};

const selectPickups = ({ entities }: GameLoop<GameEntities>) => entities.pickups;

const getSubmarinePoint = ({ submarine }: GameEntities) => {
  const box = getSubmarineBox(submarine.pitch);

  return {
    x: submarine.x + submarine.sink.x + SUBMARINE_SIZE / 2,
    y: -(submarine.y + submarine.sink.y + box.y + box.height),
  };
};

export function PickupPopups({ loop }: PickupPopupsProps) {
  const pickups = useLoopValue(loop, selectPickups);

  return (
    <View style={styles.root}>
      <WorldAnchor loop={loop} getPoint={getSubmarinePoint}>
        {pickups.map(({ id, resource }) => (
          <PickupPopup key={id} resource={resource} />
        ))}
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
