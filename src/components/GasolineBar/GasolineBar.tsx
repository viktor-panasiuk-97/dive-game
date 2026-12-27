import type { GameLoop } from '@engine/loop/createGameLoop';

import { ProgressBar } from '@/components/ProgressBar';
import type { GameEntities } from '@/game/entities';
import { LOW_PROGRESS } from '@/constants/blink';
import { useThrottledLoopValue } from '@/hooks/useThrottledLoopValue';
import { selectGasolinePercent } from '@/game/selectors';

type GasolineBarProps = {
  loop: GameLoop<GameEntities>;
};

export function GasolineBar({ loop }: GasolineBarProps) {
  const percent = useThrottledLoopValue(loop, selectGasolinePercent);

  return <ProgressBar variant="gasoline" progress={percent / 100} blinkBelow={LOW_PROGRESS} />;
}
