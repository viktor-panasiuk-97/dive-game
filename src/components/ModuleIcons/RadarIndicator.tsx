import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';
import { useTranslation } from 'react-i18next';

import type { RepairItem } from '@/constants/shopItems';
import type { GameEntities } from '@/game/entities';
import { selectCanRepairRadar } from '@/game/selectors';
import { RadarIcon } from './RadarIcon';
import { RepairButton } from './RepairButton';

type RadarIndicatorProps = {
  loop: GameLoop<GameEntities>;
  onRepair: (item: RepairItem) => void;
};

export function RadarIndicator({ loop, onRepair }: RadarIndicatorProps) {
  const { t } = useTranslation();
  const canRepair = useLoopValue(loop, selectCanRepairRadar);

  return (
    <RepairButton
      available={canRepair}
      label={t('hud.repairRadar')}
      onPress={() => onRepair('radarRepairBox')}
    >
      <RadarIcon loop={loop} />
    </RepairButton>
  );
}
