import { useTranslation } from 'react-i18next';
import { StyleSheet, Text } from 'react-native';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';

type TrunkFullNoticeProps = {
  loop: GameLoop<GameEntities>;
};

const selectShown = ({ entities }: GameLoop<GameEntities>) => entities.trunkFullTime > 0;

export function TrunkFullNotice({ loop }: TrunkFullNoticeProps) {
  const { t } = useTranslation();
  const shown = useLoopValue(loop, selectShown);

  if (!shown) return null;

  return <Text style={styles.text}>{t('hud.trunkFull')}</Text>;
}

const styles = StyleSheet.create({
  text: {
    position: 'absolute',
    top: 56, // dp
    alignSelf: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: '#fb8c00',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3, // dp
  },
});
