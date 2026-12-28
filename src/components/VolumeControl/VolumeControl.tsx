import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useClickSound } from '@/hooks/useClickSound';

const VOLUME_STEP = 10; // %

type VolumeControlProps = {
  label: string;
  value: number;
  min?: number;
  onChange: (value: number) => void;
};

export function VolumeControl({ label, value, min = 0, onChange }: VolumeControlProps) {
  const withClickSound = useClickSound();
  const playClick = withClickSound();
  // The click plays after the change, so it sounds at the new level.
  const isMin = value <= min;
  const isMax = value >= 100;
  const changeBy = (delta: number) => () => {
    onChange(value + delta);
    playClick();
  };

  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label} −`}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
          isMin && styles.disabled,
        ]}
        onPress={changeBy(-VOLUME_STEP)}
        disabled={isMin}
      >
        <Text style={styles.buttonText}>−</Text>
      </Pressable>
      <Text style={styles.value}>{value}%</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label} +`}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
          isMax && styles.disabled,
        ]}
        onPress={changeBy(VOLUME_STEP)}
        disabled={isMax}
      >
        <Text style={styles.buttonText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12, // dp
  },
  label: {
    fontSize: 18,
    minWidth: 96, // dp
    color: '#ffffff',
  },
  button: {
    width: 48, // dp
    height: 48, // dp
    borderRadius: 24, // dp
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1e6091',
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.4,
  },
  buttonText: {
    fontSize: 22,
    color: '#ffffff',
  },
  value: {
    fontSize: 18,
    minWidth: 56, // dp
    textAlign: 'center',
    color: '#ffffff',
  },
});
