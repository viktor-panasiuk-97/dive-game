import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { DivePointer } from '@/components/DivePointer';
import { LeaveButton } from '@/components/LeaveButton';
import { WorldAnchor } from '@/components/WorldAnchor';
import { getBargeRect, getWaterlineY } from '@/game/draw/barge';
import type { GameEntities } from '@/game/entities';
import { selectCanLeave } from '@/game/selectors';

type BargeLeaveButtonProps = {
  loop: GameLoop<GameEntities>;
  onPress: () => void;
};

const getBargeLeftPoint = (entities: GameEntities) => ({
  x: getBargeRect(entities, entities.boat.config.size).x,
  y: getWaterlineY(entities),
});

/** Leave button at the left of the boat, shown once unloading is over. */
export function BargeLeaveButton({ loop, onPress }: BargeLeaveButtonProps) {
  const canLeave = useLoopValue(loop, selectCanLeave);

  if (!canLeave) return null;

  return (
    <WorldAnchor loop={loop} getPoint={getBargeLeftPoint} pressable>
      <DivePointer target="leave" side="top">
        <LeaveButton onPress={onPress} />
      </DivePointer>
    </WorldAnchor>
  );
}
