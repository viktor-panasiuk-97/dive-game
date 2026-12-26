import { Pressable, StyleSheet, Text } from 'react-native';

import { useClickSound } from '@/hooks/useClickSound';

type ButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

export function Button({ title, onPress, disabled = false }: ButtonProps) {
  const withClickSound = useClickSound();

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={withClickSound(onPress)}
      style={({ pressed }) => [styles.root, pressed && styles.pressed, disabled && styles.disabled]}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    minWidth: 200, // dp
    paddingVertical: 12, // dp
    paddingHorizontal: 24, // dp
    borderRadius: 8, // dp
    alignItems: 'center',
    backgroundColor: '#1e6091',
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.4,
  },
  title: {
    fontSize: 18,
    color: '#ffffff',
  },
});
