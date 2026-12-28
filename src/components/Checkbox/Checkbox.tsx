import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useClickSound } from '@/hooks/useClickSound';

type CheckboxProps = {
  checked: boolean;
  label: string;
  /** Box only, in white for dark backgrounds; `label` stays for screen readers. */
  compact?: boolean;
  onChange: (checked: boolean) => void;
};

const BOX_SIZE = 24; // dp

export function Checkbox({ checked, label, compact, onChange }: CheckboxProps) {
  const withClickSound = useClickSound();

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={label}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      hitSlop={compact ? 12 : undefined}
      onPress={withClickSound(() => onChange(!checked))}
    >
      <View style={[styles.box, checked && styles.boxChecked, compact && styles.boxCompact]}>
        {checked && <Text style={styles.mark}>✓</Text>}
      </View>
      {!compact && <Text style={styles.label}>{label}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, // dp
  },
  pressed: {
    opacity: 0.7,
  },
  box: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4, // dp
    borderWidth: 2,
    borderColor: '#1e6091',
  },
  boxChecked: {
    backgroundColor: '#1e6091',
  },
  boxCompact: {
    borderColor: '#ffffff',
  },
  mark: {
    fontSize: 14,
    lineHeight: 16,
    color: '#ffffff',
  },
  label: {
    fontSize: 18,
    color: '#ffffff',
  },
});
