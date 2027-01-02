import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { selectShieldPercent } from '@/game/selectors';
import { ModuleIcon } from './ModuleIcon';
import { ShieldGlyph } from './ShieldGlyph';

const RING_COLOR = '#29b6f6';

type ShieldIconProps = {
  loop: GameLoop<GameEntities>;
};

export function ShieldIcon({ loop }: ShieldIconProps) {
  const percent = useLoopValue(loop, selectShieldPercent);

  return (
    <ModuleIcon
      Glyph={ShieldGlyph}
      color={RING_COLOR}
      progress={percent / 100}
      isDisabled={percent === 0}
    />
  );
}
