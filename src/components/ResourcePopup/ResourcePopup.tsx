import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, StyleSheet, Text } from 'react-native';
import Animated, { type CSSAnimationProperties } from 'react-native-reanimated';

import { Sprite } from '@engine/ui/Sprite/Sprite';

import coin from '@assets/images/ui/credits.webp';
import { type Resource, RESOURCES } from '@/constants/resources';
import { getResourceSheet } from '@/utils/getResourceSheet';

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

type ResourcePopupProps = {
  resource: Resource | 'credits';
  amount: number; // kg, or credits
  duration: number; // ms
};

export const ResourcePopup = memo(function ResourcePopup({
  resource,
  amount,
  duration,
}: ResourcePopupProps) {
  const { t } = useTranslation();

  return (
    <Animated.View style={[styles.root, RISE, { animationDuration: duration }]}>
      <Text style={styles.text}>
        {resource === 'credits' ? `+${amount}` : t('hud.resourceAmount', { value: amount })}
      </Text>
      {resource === 'credits' ? (
        <Image source={coin} style={styles.coin} fadeDuration={0} />
      ) : (
        <Sprite
          sheet={getResourceSheet(resource)}
          column={RESOURCES[resource].heapColumn}
          scale={ICON_SCALE}
        />
      )}
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2, // dp
  },
  coin: {
    width: 24, // dp
    height: 24, // dp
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
