import type { ReactNode } from 'react';
import { type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';

import { CardCorners } from './CardCorners';

type CardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  /** For overlays, so nothing behind shows through. */
  solid?: boolean;
};

/** A panel with animated corner lines, translucent unless `solid`. */
export function Card({ children, style, solid }: CardProps) {
  return (
    <View style={[styles.root, solid && styles.solid, style]}>
      {children}
      <CardCorners />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: 'rgba(36, 112, 163, 0.5)',
  },
  solid: {
    backgroundColor: 'rgb(36, 112, 163)',
  },
});
