import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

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
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: 16, // dp
    paddingHorizontal: 16, // dp
  },
});
