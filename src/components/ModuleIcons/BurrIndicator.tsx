import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';
import { useTranslation } from 'react-i18next';

import type { RepairItem } from '@/constants/shopItems';
import type { GameEntities } from '@/game/entities';
import { selectCanRepairBurr } from '@/game/selectors';
import { BurrIcon } from './BurrIcon';
import { RepairButton } from './RepairButton';

type BurrIndicatorProps = {
  loop: GameLoop<GameEntities>;
  onRepair: (item: RepairItem) => void;
};

export function BurrIndicator({ loop, onRepair }: BurrIndicatorProps) {
  const { t } = useTranslation();
  const canRepair = useLoopValue(loop, selectCanRepairBurr);

  return (
    <RepairButton
      available={canRepair}
      label={t('hud.repairBurr')}
      onPress={() => onRepair('burrRepairBox')}
    >
      <BurrIcon loop={loop} />
    </RepairButton>
  );
}
