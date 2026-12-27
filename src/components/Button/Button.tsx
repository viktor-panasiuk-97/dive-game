import { Image, type ImageSourcePropType, Pressable, StyleSheet, Text } from 'react-native';

import { useClickSound } from '@/hooks/useClickSound';

type ButtonProps = {
  title: string;
  /** Drawn after the title. */
  icon?: ImageSourcePropType;
  /** Read instead of the title, for what the icon says. */
  accessibilityLabel?: string;
  onPress: () => void;
  disabled?: boolean;
  /** `filled` is for light backgrounds. */
  variant?: 'outline' | 'filled';
};

export function Button({
  title,
  icon,
  accessibilityLabel,
  onPress,
  disabled = false,
  variant = 'outline',
}: ButtonProps) {
  const withClickSound = useClickSound();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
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
      {icon && <Image source={icon} style={styles.icon} fadeDuration={0} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6, // dp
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
  icon: {
    width: 20, // dp
    height: 20, // dp
  },
  title: {
    fontSize: 18,
    color: '#ffffff',
  },
});
