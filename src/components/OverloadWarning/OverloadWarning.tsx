import { useTranslation } from 'react-i18next';
import { StyleSheet, Text } from 'react-native';
import Animated, { type CSSAnimationProperties } from 'react-native-reanimated';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';

const BLINK: CSSAnimationProperties = {
  animationName: { from: { opacity: 1 }, to: { opacity: 0.2 } },
  animationDuration: 400, // ms
  animationIterationCount: 'infinite',
  animationDirection: 'alternate',
};

type OverloadWarningProps = {
  loop: GameLoop<GameEntities>;
};

const selectShown = ({ entities }: GameLoop<GameEntities>) => entities.overloaded;

export function OverloadWarning({ loop }: OverloadWarningProps) {
  const { t } = useTranslation();
  const shown = useLoopValue(loop, selectShown);

  if (!shown) return null;

  return (
    <Animated.View style={[styles.box, BLINK]}>
      <Text style={styles.text}>{t('hud.overload')}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 2, // dp
    borderColor: '#ff3b30',
    borderRadius: 8, // dp
    paddingHorizontal: 12, // dp
    paddingVertical: 4, // dp
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  text: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ff3b30',
  },
});
