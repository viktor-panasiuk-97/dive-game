import type { ReactNode } from 'react';
import { type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';

import { CardCorners } from './CardCorners';

type CardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/** A translucent panel with animated corner lines. */
export function Card({ children, style }: CardProps) {
  return (
    <View style={[styles.root, style]}>
      {children}
      <CardCorners />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: 'rgba(36, 112, 163, 0.5)',
  },
});
