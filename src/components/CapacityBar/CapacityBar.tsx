import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { ProgressBar } from '@/components/ProgressBar';
import { type GameEntities, TRUNK_CAPACITY } from '@/game/entities';
import { getTrunkLoad } from '@/utils/getTrunkLoad';

type CapacityBarProps = {
  loop: GameLoop<GameEntities>;
};

const selectLoad = ({ entities }: GameLoop<GameEntities>) => getTrunkLoad(entities.trunk);

export function CapacityBar({ loop }: CapacityBarProps) {
  const load = useLoopValue(loop, selectLoad);

  return <ProgressBar variant="capacity" progress={load / TRUNK_CAPACITY} />;
}
