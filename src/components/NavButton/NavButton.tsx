import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Image, Pressable, StyleSheet } from 'react-native';

import back from '@assets/images/ui/back.webp';
import home from '@assets/images/ui/home.webp';
import { useClickSound } from '@/hooks/useClickSound';

const BUTTON_SIZE = 56; // dp
const ICONS = { back, home };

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
      <Image source={ICONS[variant]} style={styles.icon} fadeDuration={0} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
  icon: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
  },
});
