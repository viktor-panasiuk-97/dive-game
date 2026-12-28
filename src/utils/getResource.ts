import { RESOURCE_NAMES } from '@/constants/resources';
import { LEVEL_CHARS } from '@/game/chars';

/** Resource hidden in the cell with the map char, or null. */
export function getResource(char: string | undefined) {
  for (let index = 0; index < RESOURCE_NAMES.length; index++) {
    if (LEVEL_CHARS[RESOURCE_NAMES[index]] === char) return RESOURCE_NAMES[index];
  }

  return null;
}
