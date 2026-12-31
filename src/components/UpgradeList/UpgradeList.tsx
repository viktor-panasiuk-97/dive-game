import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

type UpgradeListProps = {
  children: ReactNode;
};

export function UpgradeList({ children }: UpgradeListProps) {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flexGrow: 0,
    width: 440, // dp
  },
  content: {
    gap: 8, // dp
    paddingTop: 4, // dp
    paddingHorizontal: 4, // dp
    paddingBottom: 16, // dp
  },
});
