import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import Animated, { type CSSAnimationProperties } from 'react-native-reanimated';

import type { Resource } from '@/constants/resources';
import { UNLOAD_POPUP_DURATION } from '@/game/systems/unload';

const RISE: CSSAnimationProperties = {
  animationName: {
    '0%': { opacity: 0, transform: [{ translateY: 0 }] },
    '20%': { opacity: 1 },
    '70%': { opacity: 1 },
    '100%': { opacity: 0, transform: [{ translateY: -48 }] },
  },
  animationDuration: UNLOAD_POPUP_DURATION,
  animationFillMode: 'forwards',
};

type UnloadPopupProps = {
  resource: Resource;
  amount: number;
};

export function UnloadPopup({ resource, amount }: UnloadPopupProps) {
  const { t } = useTranslation();

  return (
    <Animated.Text style={[styles.text, RISE]}>
      {t('hud.unloaded', { value: amount, resource: t(`resources.${resource}`) })}
    </Animated.Text>
  );
}

const styles = StyleSheet.create({
  text: {
    position: 'absolute',
    bottom: 0,
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3, // dp
  },
});
