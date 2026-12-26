import { StyleSheet, View } from 'react-native';

import { Sprite, type SpriteSheet } from '@engine/ui/Sprite/Sprite';

export const ICON_SHEET: SpriteSheet = {
  source: require('@assets/images/ui/hud_icons.webp'),
  width: 200,
  height: 50,
  cellWidth: 50,
};
export const ICON_COLUMNS = { air: 1, capacity: 2, gasoline: 3 };
const ICON_SCALE = 0.396;
const CIRCLE_SIZE = 30; // dp

type BarIconProps = {
  variant: keyof typeof ICON_COLUMNS;
};

export function BarIcon({ variant }: BarIconProps) {
  return (
    <View style={styles.circle}>
      <Sprite sheet={ICON_SHEET} column={ICON_COLUMNS[variant]} scale={ICON_SCALE} />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    boxShadow: '0 3px 5px rgba(0, 0, 0, 0.5)',
  },
});
