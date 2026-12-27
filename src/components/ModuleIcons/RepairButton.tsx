import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { PlusSign } from '@/components/PlusSign';
import { useClickSound } from '@/hooks/useClickSound';

type RepairButtonProps = {
  available: boolean;
  label: string;
  onPress: () => void;
  children: ReactNode;
};

/** Makes the module icon repair on press, marked with a plus, while `available`. */
export function RepairButton({ available, label, onPress, children }: RepairButtonProps) {
  const withClickSound = useClickSound();

  return (
    <Pressable
      accessible={available}
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={!available}
      onPress={withClickSound(onPress)}
      hitSlop={2}
    >
      {children}
      {available && (
        <View style={styles.sign}>
          <PlusSign />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sign: {
    position: 'absolute',
    bottom: 0,
    left: -4, // dp
  },
});
