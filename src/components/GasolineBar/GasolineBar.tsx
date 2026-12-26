import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { ProgressBar } from '@/components/ProgressBar';
import { GASOLINE_CAPACITY, type GameEntities } from '@/game/entities';

type GasolineBarProps = {
  loop: GameLoop<GameEntities>;
};

const selectLitres = ({ entities }: GameLoop<GameEntities>) => Math.ceil(entities.gasoline);

export function GasolineBar({ loop }: GasolineBarProps) {
  const litres = useLoopValue(loop, selectLitres);

  return <ProgressBar variant="gasoline" progress={litres / GASOLINE_CAPACITY} blinksWhenLow />;
}
