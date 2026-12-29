import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { selectBurrOverheated, selectBurrPercent } from '@/game/selectors';
import { BurrGlyph } from './BurrGlyph';
import { HeatFill } from './HeatFill';
import { MODULE_CIRCLE_SIZE, ModuleIcon } from './ModuleIcon';

type BurrIconProps = {
  loop: GameLoop<GameEntities>;
};

export function BurrIcon({ loop }: BurrIconProps) {
  const percent = useLoopValue(loop, selectBurrPercent);
  const isOverheated = useLoopValue(loop, selectBurrOverheated);
  const isWorn = percent <= 0;

  return (
    <ModuleIcon
      Glyph={BurrGlyph}
      progress={percent / 100}
      isDisabled={isWorn}
      isBlinking={isOverheated && !isWorn}
      background={!isWorn && <HeatFill loop={loop} size={MODULE_CIRCLE_SIZE} />}
    />
  );
}
