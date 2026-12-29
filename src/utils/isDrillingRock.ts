import type { GameEntities } from '@/game/entities';
import { getCellChar } from './getCellChar';
import { isRock } from './isRock';

/** Whether the drill is locked on a boulder, hidden or showing. */
export function isDrillingRock({ map, submarine }: GameEntities) {
  const target = submarine.drillTarget;

  return !!target && isRock(getCellChar(map, target.column, target.level));
}
