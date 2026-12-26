import { useTranslation } from 'react-i18next';
import { StyleSheet, Text } from 'react-native';
import Animated, { type CSSAnimationProperties } from 'react-native-reanimated';

import { Sprite, type SpriteSheet } from '@engine/ui/Sprite/Sprite';

import { type Resource, RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import { SPRITE_SOURCES } from '@/game/spriteSources';

const FRAME_SIZE = 200; // sheet px
const ICON_SCALE = 0.14;

const RISE: Omit<CSSAnimationProperties, 'animationDuration'> = {
  animationName: {
    '0%': { opacity: 0, transform: [{ translateY: 0 }] },
    '20%': { opacity: 1 },
    '70%': { opacity: 1 },
    '100%': { opacity: 0, transform: [{ translateY: -48 }] },
  },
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

type ResourcePopupProps = {
  resource: Resource;
  amount: number; // kg
  duration: number; // ms
};

export function ResourcePopup({ resource, amount, duration }: ResourcePopupProps) {
  const { t } = useTranslation();

  return (
    <Animated.View style={[styles.root, RISE, { animationDuration: duration }]}>
      <Text style={styles.text}>{t('hud.resourceAmount', { value: amount })}</Text>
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
