import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { useClickSound } from '@/hooks/useClickSound';

type UpgradeButtonProps = {
  onPress: () => void;
};

export function UpgradeButton({ onPress }: UpgradeButtonProps) {
  const { t } = useTranslation();
  const withClickSound = useClickSound();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t('inventory.improve')}
      hitSlop={8} // brings the button to 48 dp
      onPress={withClickSound(onPress)}
      style={({ pressed }) => [styles.root, pressed && styles.pressed]}
    >
      <View style={styles.chevron} />
      <View style={styles.chevron} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 32, // dp
    height: 32, // dp
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6, // dp
    backgroundColor: '#1e6091',
    boxShadow: '0px 3px 6px rgba(0, 0, 0, 0.5)',
  },
  chevron: {
    width: 12, // dp
    height: 12, // dp
    marginVertical: -2, // dp, pulls the two together
    borderTopWidth: 3, // dp
    borderLeftWidth: 3, // dp
    borderColor: '#4cd964',
    transform: [{ translateY: 4 }, { rotate: '45deg' }], // dp, centers the pair
  },
  pressed: {
    opacity: 0.7,
  },
});
