import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useClickSound } from '@/hooks/useClickSound';

export type SelectOption<T extends string> = {
  value: T;
  label: string;
};

type SelectProps<T extends string> = {
  label: string;
  options: readonly SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  hint?: string;
};

export function Select<T extends string>({
  label,
  options,
  value,
  onChange,
  hint,
}: SelectProps<T>) {
  const withClickSound = useClickSound();

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        {options.map((option) => (
          <Pressable
            key={option.value}
            accessibilityRole="button"
            accessibilityState={{ selected: option.value === value }}
            style={[styles.option, option.value === value && styles.optionSelected]}
            onPress={withClickSound(() => onChange(option.value))}
          >
            <Text style={styles.optionText}>{option.label}</Text>
          </Pressable>
        ))}
      </View>
      {hint && <Text style={styles.hint}>{hint}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 4, // dp
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8, // dp
  },
  label: {
    fontSize: 18,
    minWidth: 96, // dp
    color: '#ffffff',
  },
  option: {
    paddingVertical: 8, // dp
    paddingHorizontal: 12, // dp
    borderRadius: 18, // dp
    backgroundColor: '#1e6091',
    opacity: 0.5,
  },
  optionSelected: {
    opacity: 1,
  },
  optionText: {
    fontSize: 14,
    color: '#ffffff',
  },
  hint: {
    maxWidth: 480, // dp
    fontSize: 12,
    textAlign: 'center',
    color: '#ffffff',
  },
});
