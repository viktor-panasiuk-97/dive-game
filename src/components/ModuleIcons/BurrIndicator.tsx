import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';
import { useTranslation } from 'react-i18next';

import type { ShopItem } from '@/constants/shopItems';
import type { GameEntities } from '@/game/entities';
import { selectCanRepairBurr, selectBurrOverheated, selectBurrPercent } from '@/game/selectors';
import { BurrGlyph } from './BurrGlyph';
import { DISABLED_GLYPH_COLOR, GLYPH_COLOR } from './glyphColors';
import { HeatFill } from './HeatFill';
import { MODULE_CIRCLE_SIZE, ModuleIcon } from './ModuleIcon';
import { RepairButton } from './RepairButton';

type BurrIndicatorProps = {
  loop: GameLoop<GameEntities>;
  onRepair: (item: ShopItem) => void;
};

export function BurrIndicator({ loop, onRepair }: BurrIndicatorProps) {
  const { t } = useTranslation();
  const canRepair = useLoopValue(loop, selectCanRepairBurr);
  const percent = useLoopValue(loop, selectBurrPercent);
  const isOverheated = useLoopValue(loop, selectBurrOverheated);
  const isWorn = percent <= 0;

  return (
    <RepairButton
      available={canRepair}
      label={t('hud.repairBurr')}
      onPress={() => onRepair('burrRepairBox')}
    >
      <ModuleIcon
        progress={percent / 100}
        isDisabled={isWorn}
        isBlinking={isOverheated && !isWorn}
        background={!isWorn && <HeatFill loop={loop} size={MODULE_CIRCLE_SIZE} />}
      >
        <BurrGlyph color={isWorn ? DISABLED_GLYPH_COLOR : GLYPH_COLOR} />
      </ModuleIcon>
    </RepairButton>
  );
}
