import type { ReactNode } from 'react';
import { ImageBackground, StyleSheet } from 'react-native';

const MENU_BACKGROUND = require('@assets/images/ui/menu_background.jpg');

type ScreenBackgroundProps = {
  children: ReactNode;
};

export function ScreenBackground({ children }: ScreenBackgroundProps) {
  return (
    <ImageBackground source={MENU_BACKGROUND} style={styles.root}>
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
