import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

type GuideListProps = {
  children: ReactNode;
};

export function GuideList({ children }: GuideListProps) {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    alignSelf: 'stretch',
  },
  content: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8, // dp
    paddingTop: 4, // dp
    paddingHorizontal: 16, // dp
    paddingBottom: 16, // dp
  },
});
