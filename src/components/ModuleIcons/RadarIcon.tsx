import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { selectRadarPercent, selectRadarWorn } from '@/game/selectors';
import { ModuleIcon } from './ModuleIcon';
import { RadarGlyph } from './RadarGlyph';

type RadarIconProps = {
  loop: GameLoop<GameEntities>;
};

export function RadarIcon({ loop }: RadarIconProps) {
  const percent = useLoopValue(loop, selectRadarPercent);
  const isWorn = useLoopValue(loop, selectRadarWorn);

  return <ModuleIcon Glyph={RadarGlyph} progress={percent / 100} isDisabled={isWorn} />;
}
