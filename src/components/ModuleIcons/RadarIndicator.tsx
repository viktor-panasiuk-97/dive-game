import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { selectRadarPercent, selectRadarWorn } from '@/game/selectors';
import { DISABLED_GLYPH_COLOR, GLYPH_COLOR } from './glyphColors';
import { ModuleIcon } from './ModuleIcon';
import { RadarGlyph } from './RadarGlyph';

type RadarIndicatorProps = {
  loop: GameLoop<GameEntities>;
};

export function RadarIndicator({ loop }: RadarIndicatorProps) {
  const percent = useLoopValue(loop, selectRadarPercent);
  const isWorn = useLoopValue(loop, selectRadarWorn);

  return (
    <ModuleIcon progress={percent / 100} isDisabled={isWorn}>
      <RadarGlyph color={isWorn ? DISABLED_GLYPH_COLOR : GLYPH_COLOR} />
    </ModuleIcon>
  );
}
