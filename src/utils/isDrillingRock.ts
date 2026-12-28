import { LEVEL_CHARS } from '@/game/chars';
import type { GameEntities } from '@/game/entities';

/** Whether the drill is locked on a boulder, hidden or showing. */
export function isDrillingRock({ map, submarine }: GameEntities) {
  const target = submarine.drillTarget;

  if (!target) return false;

  const char = map[map.length - 1 - target.level]?.[target.column];

  return char === LEVEL_CHARS.rock || char === LEVEL_CHARS.shownRock;
}
