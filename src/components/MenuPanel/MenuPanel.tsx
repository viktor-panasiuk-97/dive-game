import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { Card } from '@/components/Card';

type MenuPanelProps = {
  children: ReactNode;
};

export function MenuPanel({ children }: MenuPanelProps) {
  return <Card style={styles.root}>{children}</Card>;
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    gap: 8, // dp
    paddingVertical: 16, // dp
    width: 400, // dp
  },
});
