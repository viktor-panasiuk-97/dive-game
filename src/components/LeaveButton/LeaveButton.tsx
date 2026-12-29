import { useTranslation } from 'react-i18next';
import { Image, StyleSheet } from 'react-native';

import { TapPressable } from '@engine/ui/TapPressable';

import leaveIcon from '@assets/images/ui/leave_btn.webp';
import { useClickSound } from '@/hooks/useClickSound';

const SIZE = 64; // dp

type LeaveButtonProps = {
  onPress: () => void;
};

/** Asks to end the dive. */
export function LeaveButton({ onPress }: LeaveButtonProps) {
  const { t } = useTranslation();
  const withClickSound = useClickSound();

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
