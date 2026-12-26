import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useClickSound } from '@/hooks/useClickSound';

type TabsProps<T extends string> = {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

export function Tabs<T extends string>({ options, value, onChange }: TabsProps<T>) {
  const withClickSound = useClickSound();

  return (
    <View accessibilityRole="tablist" style={styles.root}>
      {options.map((option) => (
        <Pressable
          key={option.value}
          accessibilityRole="tab"
          accessibilityState={{ selected: option.value === value }}
          onPress={withClickSound(() => onChange(option.value))}
          style={[styles.tab, option.value === value && styles.selected]}
        >
          <Text style={styles.label}>{option.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    gap: 8, // dp
  },
  tab: {
    minWidth: 140, // dp
    paddingVertical: 10, // dp
    paddingHorizontal: 16, // dp
    borderRadius: 8, // dp
    alignItems: 'center',
    backgroundColor: '#7a8a99',
  },
  selected: {
    backgroundColor: '#1e6091',
  },
  label: {
    fontSize: 16,
    color: '#ffffff',
  },
});
