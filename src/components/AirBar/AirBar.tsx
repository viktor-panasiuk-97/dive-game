import type { GameLoop } from '@engine/loop/createGameLoop';

import { ProgressBar } from '@/components/ProgressBar';
import type { GameEntities } from '@/game/entities';
import { useThrottledLoopValue } from '@/hooks/useThrottledLoopValue';
import { selectAirPercent } from '@/game/selectors';

type AirBarProps = {
  loop: GameLoop<GameEntities>;
};

export function AirBar({ loop }: AirBarProps) {
  const percent = useThrottledLoopValue(loop, selectAirPercent);

  return <ProgressBar variant="air" progress={percent / 100} blinksWhenLow />;
}
