import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { ProgressBar } from '@/components/ProgressBar';
import { AIR_CAPACITY, type GameEntities } from '@/game/entities';

type AirBarProps = {
  loop: GameLoop<GameEntities>;
};

const selectKilograms = ({ entities }: GameLoop<GameEntities>) => Math.ceil(entities.air);

export function AirBar({ loop }: AirBarProps) {
  const kilograms = useLoopValue(loop, selectKilograms);

  return <ProgressBar variant="air" progress={kilograms / AIR_CAPACITY} blinksWhenLow />;
}
