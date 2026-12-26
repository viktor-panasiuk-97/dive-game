import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

type MenuPanelProps = {
  children: ReactNode;
};

export function MenuPanel({ children }: MenuPanelProps) {
  return <View style={styles.root}>{children}</View>;
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    gap: 8, // dp
    paddingVertical: 16, // dp
    width: 400, // dp
    backgroundColor: 'rgba(36, 112, 163, 0.4)',
  },
});
