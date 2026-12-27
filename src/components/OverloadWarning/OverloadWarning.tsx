import { useTranslation } from 'react-i18next';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { WarningBanner } from '@/components/WarningBanner';
import type { GameEntities } from '@/game/entities';
import { selectOverloaded } from '@/game/selectors';

type OverloadWarningProps = {
  loop: GameLoop<GameEntities>;
};

export function OverloadWarning({ loop }: OverloadWarningProps) {
  const { t } = useTranslation();
  const shown = useLoopValue(loop, selectOverloaded);

  if (!shown) return null;

  return <WarningBanner text={t('hud.overload')} />;
}
