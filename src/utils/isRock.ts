import { LEVEL_CHARS } from '@/game/chars';

/** Whether the map char is a rock, hidden or showing. */
export function isRock(char: string | undefined) {
  return char === LEVEL_CHARS.rock || char === LEVEL_CHARS.shownRock;
}
