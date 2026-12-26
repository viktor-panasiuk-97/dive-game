import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { useClickSound } from '@/hooks/useClickSound';
import { useLeaveDive } from '@/hooks/useLeaveDive';

const SIZE = 64; // dp

type LeaveButtonProps = {
  loop: GameLoop<GameEntities>;
};

/** Sells the boat's cargo and ends the dive, shown once unloading is over. */
export function LeaveButton({ loop }: LeaveButtonProps) {
  const { t } = useTranslation();
  const { canLeave, leave } = useLeaveDive(loop);
  const withClickSound = useClickSound();

  if (!canLeave) return null;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={withClickSound(leave)}
      style={({ pressed }) => [styles.root, pressed && styles.pressed]}
    >
      <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit>
        {t('hud.leave')}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    width: SIZE,
    height: SIZE,
    marginRight: SIZE, // keeps the circle left of the anchor point
    paddingHorizontal: 6, // dp
    borderRadius: SIZE / 2,
    borderWidth: 2, // dp
    borderColor: '#ffffff',
    backgroundColor: '#1e6091',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.5)',
  },
  pressed: {
    opacity: 0.7,
  },
  title: {
    fontSize: 14,
    color: '#ffffff',
  },
});
