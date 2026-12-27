import type { GameLoop } from '@engine/loop/createGameLoop';

import { ProgressBar } from '@/components/ProgressBar';
import type { GameEntities } from '@/game/entities';
import { FULL_PROGRESS } from '@/constants/blink';
import { useThrottledLoopValue } from '@/hooks/useThrottledLoopValue';
import { selectTrunkPercent } from '@/game/selectors';

type CapacityBarProps = {
  loop: GameLoop<GameEntities>;
};

export function CapacityBar({ loop }: CapacityBarProps) {
  const percent = useThrottledLoopValue(loop, selectTrunkPercent);

  return <ProgressBar variant="capacity" progress={percent / 100} blinkAbove={FULL_PROGRESS} />;
}
