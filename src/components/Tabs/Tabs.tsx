import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/Button';
import { IntroTarget } from '@/components/IntroTarget';
import { INTRO_STEPS, type IntroPath } from '@/constants/introSteps';

/** More tabs than this are drawn narrower to fit next to the back button. */
const MAX_WIDE_TABS = 3;

type TabsProps<T extends string> = {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** Screen of the tabs, to let the menu tour point at them. */
  introPath?: IntroPath;
};

export function Tabs<T extends string>({ options, value, onChange, introPath }: TabsProps<T>) {
  return (
    <View accessibilityRole="tablist" style={styles.root}>
      {options.map((option) => {
        const button = (
          <Button
            key={option.value}
            title={option.label}
            selected={option.value === value}
            onPress={() => onChange(option.value)}
            variant="filled"
            size={options.length > MAX_WIDE_TABS ? 'compact' : 'regular'}
          />
        );
        const step = INTRO_STEPS.find(
          (item) => item.path === introPath && 'tab' in item && item.tab === option.value,
        );

        return step ? (
          <IntroTarget key={option.value} step={step.id} side="bottom">
            {button}
          </IntroTarget>
        ) : (
          button
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    zIndex: 1, // the tour arrow hangs over the content below
    gap: 8, // dp
  },
});
