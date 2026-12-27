import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/Button';

/** More tabs than this are drawn narrower to fit next to the back button. */
const MAX_WIDE_TABS = 3;

type TabsProps<T extends string> = {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

export function Tabs<T extends string>({ options, value, onChange }: TabsProps<T>) {
  return (
    <View accessibilityRole="tablist" style={styles.root}>
      {options.map((option) => (
        <Button
          key={option.value}
          title={option.label}
          selected={option.value === value}
          onPress={() => onChange(option.value)}
          variant="filled"
          size={options.length > MAX_WIDE_TABS ? 'compact' : 'regular'}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    gap: 8, // dp
  },
});
