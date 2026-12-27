import { StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { selectDepth } from '@/game/selectors';
import { useThrottledLoopValue } from '@/hooks/useThrottledLoopValue';

type DepthMeterProps = {
  loop: GameLoop<GameEntities>;
};

export function DepthMeter({ loop }: DepthMeterProps) {
  const { t } = useTranslation();
  const depth = useThrottledLoopValue(loop, selectDepth);

  return (
    <Text style={[styles.text, depth > loop.entities.submarine.maxDepth && styles.overloaded]}>
      {t('hud.depth', { value: depth })}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'],
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3, // dp
  },
  overloaded: {
    color: '#ff3b30',
  },
});
