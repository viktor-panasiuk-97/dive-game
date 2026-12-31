import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

type ShopListProps = {
  children: ReactNode;
};

export function ShopList({ children }: ShopListProps) {
  return (
    <ScrollView
      horizontal
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {/* As tall as the tallest card, so the others stretch to it. */}
      <View style={styles.row}>{children}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingHorizontal: 16, // dp
    paddingVertical: 4, // dp
  },
  row: {
    flexDirection: 'row',
    gap: 16, // dp
  },
});
