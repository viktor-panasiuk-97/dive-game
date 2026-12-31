import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { HoldIconButton } from '@/components/HoldIconButton';
import { BLINK } from '@/constants/blink';
import type { GameEntities } from '@/game/entities';
import { selectCanReleaseAir } from '@/game/selectors';

const BUTTON_SIZE = 112; // dp

type SpeedUpButtonProps = {
  loop: GameLoop<GameEntities>;
  onPressedChange: (pressed: boolean) => void;
  onReleaseAir: () => void;
};

/** Boosts while held. Out of gasoline it blinks orange and a press releases the air. */
export function SpeedUpButton({ loop, onPressedChange, onReleaseAir }: SpeedUpButtonProps) {
  const canReleaseAir = useLoopValue(loop, selectCanReleaseAir);

  const changePressed = (pressed: boolean) => {
    if (pressed && canReleaseAir) onReleaseAir();
    onPressedChange(pressed);
  };

  return (
    <View>
      <HoldIconButton
        icon="speedUp"
        size={BUTTON_SIZE}
        spinsWhenPressed
        onPressedChange={changePressed}
      />
      {canReleaseAir && <Animated.View pointerEvents="none" style={[styles.alert, BLINK]} />}
    </View>
  );
}

const styles = StyleSheet.create({
  alert: {
    ...StyleSheet.absoluteFill,
    borderRadius: BUTTON_SIZE / 2,
    borderWidth: 6, // dp
    borderColor: '#ff8c00',
    backgroundColor: 'rgba(255, 140, 0, 0.35)',
  },
});
