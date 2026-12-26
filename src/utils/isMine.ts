import { LEVEL_CHARS } from '@/game/chars';

/** Whether the map char is a floating or a ground mine. */
export function isMine(char: string | undefined) {
  return char === LEVEL_CHARS.mine || char === LEVEL_CHARS.groundMine;
}
