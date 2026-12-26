import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text } from 'react-native';

type NavButtonProps = {
  variant?: 'back' | 'home';
};

export function NavButton({ variant = 'back' }: NavButtonProps) {
  const { t } = useTranslation();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => (variant === 'home' ? router.dismissTo('/') : router.back())}
      style={({ pressed }) => [styles.root, pressed && styles.pressed]}
    >
      <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit>
        {t(`nav.${variant}`)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 56, // dp
    height: 56, // dp
    padding: 4, // dp
    borderRadius: 28, // dp
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1e6091',
  },
  pressed: {
    opacity: 0.7,
  },
  title: {
    fontSize: 14,
    color: '#ffffff',
  },
});
