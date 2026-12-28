import { useTranslation } from 'react-i18next';
import { Image, StyleSheet } from 'react-native';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';
import { TapPressable } from '@engine/ui/TapPressable';

import leaveIcon from '@assets/images/ui/leave_btn.webp';
import type { GameEntities } from '@/game/entities';
import { selectCanLeave } from '@/game/selectors';
import { useClickSound } from '@/hooks/useClickSound';

const SIZE = 64; // dp

type LeaveButtonProps = {
  loop: GameLoop<GameEntities>;
  onPress: () => void;
};

/** Asks to end the dive, shown once unloading is over. */
export function LeaveButton({ loop, onPress }: LeaveButtonProps) {
  const { t } = useTranslation();
  const canLeave = useLoopValue(loop, selectCanLeave);
  const withClickSound = useClickSound();

  if (!canLeave) return null;

  return (
    <TapPressable
      accessibilityLabel={t('hud.leave')}
      onPress={withClickSound(onPress)}
      style={({ pressed }) => [styles.root, pressed && styles.pressed]}
    >
      <Image source={leaveIcon} style={styles.icon} fadeDuration={0} />
    </TapPressable>
  );
}

const styles = StyleSheet.create({
  root: {
    marginRight: SIZE, // keeps the button left of the anchor point
  },
  pressed: {
    opacity: 0.7,
  },
  icon: {
    width: SIZE,
    height: SIZE,
  },
});
