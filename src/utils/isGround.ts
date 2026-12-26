import { LEVEL_CHARS } from '@/game/chars';

const GROUND_CHARS: ReadonlySet<string> = new Set([
  LEVEL_CHARS.ground,
  LEVEL_CHARS.coal,
  LEVEL_CHARS.silver,
  LEVEL_CHARS.gold,
  LEVEL_CHARS.groundMine,
]);

/** Whether the map char is ground, with or without a resource hidden inside. */
export function isGround(char: string | undefined) {
  return char !== undefined && GROUND_CHARS.has(char);
}
