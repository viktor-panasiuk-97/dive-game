import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { selectBurrOverheated, selectBurrPercent } from '@/game/selectors';
import { BurrGlyph } from './BurrGlyph';
import { DISABLED_GLYPH_COLOR, GLYPH_COLOR } from './glyphColors';
import { HeatFill } from './HeatFill';
import { MODULE_CIRCLE_SIZE, ModuleIcon } from './ModuleIcon';

type BurrIndicatorProps = {
  loop: GameLoop<GameEntities>;
};

export function BurrIndicator({ loop }: BurrIndicatorProps) {
  const percent = useLoopValue(loop, selectBurrPercent);
  const isOverheated = useLoopValue(loop, selectBurrOverheated);
  const isWorn = percent <= 0;

  return (
    <ModuleIcon
      progress={percent / 100}
      isDisabled={isWorn}
      isBlinking={isOverheated && !isWorn}
      background={!isWorn && <HeatFill loop={loop} size={MODULE_CIRCLE_SIZE} />}
    >
      <BurrGlyph color={isWorn ? DISABLED_GLYPH_COLOR : GLYPH_COLOR} />
    </ModuleIcon>
  );
}
