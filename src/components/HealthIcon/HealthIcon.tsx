import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { RingIcon } from '@/components/RingIcon';
import { LOW_PROGRESS } from '@/constants/blink';
import type { GameEntities } from '@/game/entities';
import { selectHealthPercent } from '@/game/selectors';
import { useIsDropping } from '@/hooks/useIsDropping';

const SUBMARINE_COLUMN = 0;

type HealthIconProps = {
  loop: GameLoop<GameEntities>;
};

export function HealthIcon({ loop }: HealthIconProps) {
  const progress = useLoopValue(loop, selectHealthPercent) / 100;
  const isDropping = useIsDropping(progress);

  return (
    <RingIcon
      column={SUBMARINE_COLUMN}
      color="#4cd137"
      progress={progress}
      isBlinking={isDropping}
      blinkBelow={LOW_PROGRESS}
    />
  );
}
