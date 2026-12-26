import { StyleSheet, View } from 'react-native';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { UnloadPopup } from './UnloadPopup';

type UnloadPopupsProps = {
  loop: GameLoop<GameEntities>;
};

const selectUnloads = ({ entities }: GameLoop<GameEntities>) => entities.unloads;

export function UnloadPopups({ loop }: UnloadPopupsProps) {
  const unloads = useLoopValue(loop, selectUnloads);

  return (
    <View style={styles.root}>
      {unloads.map(({ id, resource, amount }) => (
        <UnloadPopup key={id} resource={resource} amount={amount} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignSelf: 'stretch',
    alignItems: 'center',
  },
});
