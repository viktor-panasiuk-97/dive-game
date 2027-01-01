import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet } from 'react-native';

import { PlusSign } from '@/components/PlusSign';
import { useClickSound } from '@/hooks/useClickSound';

type TemporaryRepairButtonProps = {
  onPress: () => void;
};

export function TemporaryRepairButton({ onPress }: TemporaryRepairButtonProps) {
  const { t } = useTranslation();
  const withClickSound = useClickSound();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t('mechanic.title')}
      hitSlop={8} // brings the button to 48 dp
      onPress={withClickSound(onPress)}
      style={({ pressed }) => [styles.root, pressed && styles.pressed]}
    >
      <PlusSign />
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
  pressed: {
    opacity: 0.7,
  },
});
