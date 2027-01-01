import type { ReactNode } from 'react';
import { Image, type ImageSourcePropType, Pressable, StyleSheet, Text, View } from 'react-native';

import { useClickSound } from '@/hooks/useClickSound';
import { usePendingPress } from '@/hooks/usePendingPress';

const SMALL_HIT_SLOP = { top: 8, bottom: 8 }; // dp, brings the small button to 48 dp
const THIN_HIT_SLOP = { top: 18 }; // dp, the same for the thin one, which sits at the row's bottom

type ButtonProps = {
  title: string;
  /** Drawn before the title. */
  leading?: ReactNode;
  /** Drawn after the title. */
  icon?: ImageSourcePropType;
  /** Read instead of the title, for what the icon says. */
  accessibilityLabel?: string;
  onPress: () => void;
  disabled?: boolean;
  /** Disables the button for a moment after a press, for the ones that spend or earn credits. */
  changesCredits?: boolean;
  /** `filled` is for light backgrounds. */
  variant?: 'outline' | 'filled';
  /** `compact` is only narrower, `small` sits in the bottom right corner of its row, `square` holds a single sign, `thin` is a low `small`, for rows of 48 dp or more. */
  size?: 'regular' | 'compact' | 'small' | 'thin' | 'square';
  /** Makes the button a tab, outlined while `true`. */
  selected?: boolean;
};

export function Button({
  title,
  leading,
  icon,
  accessibilityLabel,
  onPress,
  disabled = false,
  changesCredits = false,
  variant = 'outline',
  size = 'regular',
  selected,
}: ButtonProps) {
  const withClickSound = useClickSound();
  const { pending, press } = usePendingPress(onPress);
  const inactive = disabled || pending;

  return (
    <Pressable
      accessibilityRole={selected === undefined ? 'button' : 'tab'}
      accessibilityState={{ disabled: inactive, busy: pending, selected }}
      accessibilityLabel={accessibilityLabel}
      disabled={inactive}
      hitSlop={size === 'small' ? SMALL_HIT_SLOP : size === 'thin' ? THIN_HIT_SLOP : undefined}
      onPress={withClickSound(changesCredits ? press : onPress)}
      style={({ pressed }) => [
        styles.root,
        styles[variant],
        size === 'compact' && styles.compact,
        size === 'small' && styles.small,
        size === 'thin' && styles.thin,
        size === 'square' && styles.square,
        selected !== undefined && styles.tab,
        selected && styles.selected,
        selected === false && styles.unselected,
        pressed && styles.pressed,
      ]}
    >
      {leading}
      <Text style={[styles.title, size === 'thin' && styles.thinTitle]}>{title}</Text>
      {icon && <Image source={icon} style={styles.icon} fadeDuration={0} />}
      {inactive && <View style={styles.overlay} />}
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
  compact: {
    minWidth: 120, // dp
  },
  small: {
    alignSelf: 'flex-end',
    minWidth: 0,
    marginBottom: 8, // dp
    paddingVertical: 4, // dp
    paddingHorizontal: 8, // dp
  },
  thin: {
    alignSelf: 'flex-end',
    minWidth: 0,
    paddingVertical: 4, // dp
    paddingHorizontal: 14, // dp
  },
  square: {
    minWidth: 48, // dp
    minHeight: 48, // dp
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  tab: {
    paddingHorizontal: 14, // dp
    borderBottomWidth: 2, // dp
    borderColor: 'transparent',
  },
  selected: {
    borderColor: '#ffffff',
  },
  unselected: {
    opacity: 0.8,
  },
  pressed: {
    transform: [{ translateY: 2 }], // dp
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.5)',
    opacity: 0.7,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(120, 120, 120, 0.7)',
  },
  icon: {
    width: 20, // dp
    height: 20, // dp
  },
  title: {
    fontSize: 18,
    color: '#ffffff',
  },
  thinTitle: {
    fontSize: 14,
    lineHeight: 20,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});
