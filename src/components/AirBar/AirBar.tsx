import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { ProgressBar } from '@/components/ProgressBar';
import type { GameEntities } from '@/game/entities';
import { LOW_PROGRESS } from '@/constants/blink';
import { useThrottledLoopValue } from '@/hooks/useThrottledLoopValue';
import { selectAirPercent, selectLosingAirFast } from '@/game/selectors';

type AirBarProps = {
  loop: GameLoop<GameEntities>;
};

export function AirBar({ loop }: AirBarProps) {
  const percent = useThrottledLoopValue(loop, selectAirPercent);
  const isLosingFast = useLoopValue(loop, selectLosingAirFast);

  return (
    <ProgressBar
      variant="air"
      progress={percent / 100}
      blinkBelow={LOW_PROGRESS}
      isDropping={isLosingFast}
    />
  );
}
