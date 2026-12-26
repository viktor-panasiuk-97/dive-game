import { StyleSheet, Text } from 'react-native';
import Animated, { type CSSAnimationProperties } from 'react-native-reanimated';

import { Sprite, type SpriteSheet } from '@engine/ui/Sprite/Sprite';

import { type Resource, RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { PICKUP_POPUP_DURATION } from '@/game/systems/pickups';

const FRAME_SIZE = 200; // sheet px
const ICON_SCALE = 0.14;

const RISE: CSSAnimationProperties = {
  animationName: {
    '0%': { opacity: 0, transform: [{ translateY: 0 }] },
    '20%': { opacity: 1 },
    '70%': { opacity: 1 },
    '100%': { opacity: 0, transform: [{ translateY: -48 }] },
  },
  animationDuration: PICKUP_POPUP_DURATION,
  animationFillMode: 'forwards',
};

const getSheet = (resource: Resource): SpriteSheet => {
  const { heapSprite } = RESOURCES[resource];
  const columns = RESOURCE_NAMES.filter((name) => RESOURCES[name].heapSprite === heapSprite).length;

  return {
    source: SPRITE_SOURCES[heapSprite].source,
    width: FRAME_SIZE * columns,
    height: FRAME_SIZE,
    cellWidth: FRAME_SIZE,
  };
};

type PickupPopupProps = {
  resource: Resource;
};

export function PickupPopup({ resource }: PickupPopupProps) {
  return (
    <Animated.View style={[styles.root, RISE]}>
      <Text style={styles.text}>+1</Text>
      <Sprite
        sheet={getSheet(resource)}
        column={RESOURCES[resource].heapColumn}
        scale={ICON_SCALE}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2, // dp
  },
  text: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3, // dp
  },
});
