import { useTranslation } from 'react-i18next';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { WarningBanner } from '@/components/WarningBanner';
import type { GameEntities } from '@/game/entities';
import { selectInOil } from '@/game/selectors';

type OilWarningProps = {
  loop: GameLoop<GameEntities>;
};

export function OilWarning({ loop }: OilWarningProps) {
  const { t } = useTranslation();
  const shown = useLoopValue(loop, selectInOil);

  if (!shown) return null;

  return <WarningBanner text={t('hud.oil')} />;
}
