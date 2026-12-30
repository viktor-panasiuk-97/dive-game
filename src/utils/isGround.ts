import { RESOURCE_NAMES } from '@/constants/resources';
import { LEVEL_CHARS } from '@/game/chars';

const PLAIN_GROUND_CHARS: ReadonlySet<string> = new Set([
  LEVEL_CHARS.ground,
  LEVEL_CHARS.sand,
  LEVEL_CHARS.clay,
  LEVEL_CHARS.stone,
  LEVEL_CHARS.basalt,
  LEVEL_CHARS.gravel,
]);

const GROUND_CHARS: ReadonlySet<string> = new Set([
  ...PLAIN_GROUND_CHARS,
  ...RESOURCE_NAMES.map((resource) => LEVEL_CHARS[resource]),
  LEVEL_CHARS.groundMine,
  LEVEL_CHARS.gasoline,
  LEVEL_CHARS.oilSource,
  LEVEL_CHARS.rock,
  LEVEL_CHARS.shownRock,
  LEVEL_CHARS.chest,
  LEVEL_CHARS.shownChest,
]);

/** Whether the map char is ground of any type with nothing hidden inside. */
export function isPlainGround(char: string | undefined) {
  return char !== undefined && PLAIN_GROUND_CHARS.has(char);
}

/** Whether the map char is ground, with or without a resource hidden inside. */
export function isGround(char: string | undefined) {
  return char !== undefined && GROUND_CHARS.has(char);
}
