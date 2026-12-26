import { Pressable, StyleSheet, Text } from 'react-native';

import { useClickSound } from '@/hooks/useClickSound';

type ButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  /** `filled` is for light backgrounds. */
  variant?: 'outline' | 'filled';
};

export function Button({ title, onPress, disabled = false, variant = 'outline' }: ButtonProps) {
  const withClickSound = useClickSound();

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={withClickSound(onPress)}
      style={({ pressed }) => [
        styles.root,
        styles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    paddingVertical: 12, // dp
    paddingHorizontal: 24, // dp
    alignItems: 'center',
    boxShadow: '0px 6px 10px rgba(0, 0, 0, 0.5)',
  },
  outline: {
    minWidth: 280, // dp
    borderWidth: 1, // dp
    borderColor: '#ffffff',
    backgroundColor: 'rgba(11, 46, 79, 0.7)',
  },
  filled: {
    minWidth: 200, // dp
    backgroundColor: '#1e6091',
  },
  pressed: {
    transform: [{ translateY: 2 }], // dp
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.5)',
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
