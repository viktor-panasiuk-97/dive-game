import { StyleSheet, View } from 'react-native';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { ResourcePopup } from '@/components/ResourcePopup';
import type { GameEntities } from '@/game/entities';
import { UNLOAD_POPUP_DURATION } from '@/game/systems/handlers/unload';

type UnloadPopupsProps = {
  loop: GameLoop<GameEntities>;
};

const selectUnloads = ({ entities }: GameLoop<GameEntities>) => entities.unloads;

export function UnloadPopups({ loop }: UnloadPopupsProps) {
  const unloads = useLoopValue(loop, selectUnloads);

  return (
    <View style={styles.root}>
      {unloads.map(({ id, resource, amount }) => (
        <ResourcePopup
          key={id}
          resource={resource}
          amount={amount}
          duration={UNLOAD_POPUP_DURATION}
        />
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
