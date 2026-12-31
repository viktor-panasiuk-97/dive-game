import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

type ItemColumnProps = {
  title: string;
  children: ReactNode;
};

export function ItemColumn({ title, children }: ItemColumnProps) {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>{title}</Text>
      <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 300, // dp
    gap: 8, // dp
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
