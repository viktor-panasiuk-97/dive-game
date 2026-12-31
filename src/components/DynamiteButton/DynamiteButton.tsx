import { StyleSheet, Text, View } from 'react-native';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { HoldIconButton } from '@/components/HoldIconButton';
import type { GameEntities } from '@/game/entities';
import { selectDynamiteCount } from '@/game/selectors';

type DynamiteButtonProps = {
  loop: GameLoop<GameEntities>;
  onPress: () => void;
};

/** Places a dynamite as soon as a finger touches it. Shown only while the boat has some. */
export function DynamiteButton({ loop, onPress }: DynamiteButtonProps) {
  const count = useLoopValue(loop, selectDynamiteCount);

  if (count === 0) return null;

  return (
    <View>
      <HoldIconButton
        icon="dynamite"
        onPressedChange={(pressed) => {
          if (pressed) onPress();
        }}
      />
      <View pointerEvents="none" style={styles.badge}>
        <Text style={styles.count}>{count}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -4, // dp
    right: -4, // dp
    minWidth: 22, // dp
    height: 22, // dp
    paddingHorizontal: 4, // dp
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11, // dp
    borderWidth: 2, // dp
    borderColor: '#a6b3bd',
    backgroundColor: '#ffffff',
  },
  count: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1f3a4d',
  },
});
