import { RESOURCE_NAMES } from '@/constants/resources';
import { LEVEL_CHARS } from '@/game/chars';

/** Resource hidden in the cell with the map char, or null. */
export function getResource(char: string | undefined) {
  return RESOURCE_NAMES.find((resource) => LEVEL_CHARS[resource] === char) ?? null;
}
