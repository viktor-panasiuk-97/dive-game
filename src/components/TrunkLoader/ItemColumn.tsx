import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

type ItemColumnProps = {
  title: string;
  /** Lets a dragged card leave the column. */
  dragging?: boolean;
  children: ReactNode;
};

export function ItemColumn({ title, dragging, children }: ItemColumnProps) {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>{title}</Text>
      <ScrollView
        style={dragging && styles.unclipped}
        contentContainerStyle={styles.content}
        scrollEnabled={!dragging}
      >
        {children}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 300, // dp
    gap: 8, // dp
  },
  unclipped: {
    overflow: 'visible',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  content: {
    gap: 8, // dp
    paddingTop: 4, // dp
    paddingHorizontal: 4, // dp
    paddingBottom: 16, // dp
  },
});
