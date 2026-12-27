import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';
import { useTranslation } from 'react-i18next';

import type { ShopItem } from '@/constants/shopItems';
import type { GameEntities } from '@/game/entities';
import { selectCanRepairRadar, selectRadarPercent, selectRadarWorn } from '@/game/selectors';
import { DISABLED_GLYPH_COLOR, GLYPH_COLOR } from './glyphColors';
import { ModuleIcon } from './ModuleIcon';
import { RadarGlyph } from './RadarGlyph';
import { RepairButton } from './RepairButton';

type RadarIndicatorProps = {
  loop: GameLoop<GameEntities>;
  onRepair: (item: ShopItem) => void;
};

export function RadarIndicator({ loop, onRepair }: RadarIndicatorProps) {
  const { t } = useTranslation();
  const canRepair = useLoopValue(loop, selectCanRepairRadar);
  const percent = useLoopValue(loop, selectRadarPercent);
  const isWorn = useLoopValue(loop, selectRadarWorn);

  return (
    <RepairButton
      available={canRepair}
      label={t('hud.repairRadar')}
      onPress={() => onRepair('radarRepairBox')}
    >
      <ModuleIcon progress={percent / 100} isDisabled={isWorn}>
        <RadarGlyph color={isWorn ? DISABLED_GLYPH_COLOR : GLYPH_COLOR} />
      </ModuleIcon>
    </RepairButton>
  );
}
