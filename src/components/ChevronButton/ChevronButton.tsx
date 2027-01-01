import { Pressable, StyleSheet, View } from 'react-native';

import { useClickSound } from '@/hooks/useClickSound';

type ChevronButtonProps = {
  direction: 'up' | 'left' | 'right';
  accessibilityLabel: string;
  disabled?: boolean;
  onPress: () => void;
};

/** A small square button with an arrow, a double chevron when pointing up. */
export function ChevronButton({
  direction,
  accessibilityLabel,
  disabled,
  onPress,
}: ChevronButtonProps) {
  const withClickSound = useClickSound();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      hitSlop={8} // brings the button to 48 dp
      onPress={withClickSound(onPress)}
      style={({ pressed }) => [styles.root, disabled && styles.disabled, pressed && styles.pressed]}
    >
      {direction === 'up' ? (
        <>
          <View style={styles.chevron} />
          <View style={styles.chevron} />
        </>
      ) : (
        // Two mirrored bars, so the arrow is symmetric around the center of the button.
        <View style={direction === 'left' && styles.mirrored}>
          <View style={[styles.bar, styles.upperBar]} />
          <View style={[styles.bar, styles.lowerBar]} />
        </View>
      )}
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
  mirrored: {
    transform: [{ scaleX: -1 }],
  },
  bar: {
    width: 12, // dp
    height: 3, // dp
    borderRadius: 1.5, // dp
    backgroundColor: '#4cd964',
  },
  upperBar: {
    transform: [{ translateY: -1.7 }, { rotate: '45deg' }], // dp, meets the lower bar at the tip
  },
  lowerBar: {
    transform: [{ translateY: 1.7 }, { rotate: '-45deg' }], // dp
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.7,
  },
});
