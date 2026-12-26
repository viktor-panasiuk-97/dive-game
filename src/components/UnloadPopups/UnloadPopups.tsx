import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { UnloadAnchor } from './UnloadAnchor';
import { UnloadPopup } from './UnloadPopup';

type UnloadPopupsProps = {
  loop: GameLoop<GameEntities>;
};

const selectUnloads = ({ entities }: GameLoop<GameEntities>) => entities.unloads;

export function UnloadPopups({ loop }: UnloadPopupsProps) {
  const unloads = useLoopValue(loop, selectUnloads);
  const [height, setHeight] = useState(0);

  return (
    <View style={styles.root} onLayout={(event) => setHeight(event.nativeEvent.layout.height)}>
      {unloads.length > 0 && (
        <UnloadAnchor loop={loop} height={height}>
          {unloads.map(({ id, resource, amount }) => (
            <UnloadPopup key={id} resource={resource} amount={amount} />
          ))}
        </UnloadAnchor>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    pointerEvents: 'none',
  },
});
