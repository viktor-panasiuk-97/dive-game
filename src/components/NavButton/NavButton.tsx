import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet } from 'react-native';

import { Sprite } from '@engine/ui/Sprite/Sprite';

import { CONTROLS_COLUMNS, CONTROLS_SHEET } from '@/constants/controlsSheet';
import { useClickSound } from '@/hooks/useClickSound';

const BUTTON_SIZE = 56; // dp

type NavButtonProps = {
  variant?: 'back' | 'home';
};

export function NavButton({ variant = 'back' }: NavButtonProps) {
  const { t } = useTranslation();
  const withClickSound = useClickSound();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t(`nav.${variant}`)}
      onPress={withClickSound(() => (variant === 'home' ? router.dismissTo('/') : router.back()))}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Sprite
        sheet={CONTROLS_SHEET}
        column={CONTROLS_COLUMNS[variant]}
        scale={BUTTON_SIZE / CONTROLS_SHEET.cellWidth!}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
});
