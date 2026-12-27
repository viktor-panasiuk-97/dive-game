import { useTranslation } from 'react-i18next';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { WarningBanner } from '@/components/WarningBanner';
import type { GameEntities } from '@/game/entities';
import { selectBurrOverheated } from '@/game/selectors';

type BurrOverheatWarningProps = {
  loop: GameLoop<GameEntities>;
};

export function BurrOverheatWarning({ loop }: BurrOverheatWarningProps) {
  const { t } = useTranslation();
  const shown = useLoopValue(loop, selectBurrOverheated);

  if (!shown) return null;

  return <WarningBanner text={t('hud.burrOverheat')} />;
}
