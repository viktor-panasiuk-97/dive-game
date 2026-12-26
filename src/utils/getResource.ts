import { LEVEL_CHARS } from '@/game/chars';

export type Resource = 'coal' | 'silver' | 'gold';

const RESOURCES: Resource[] = ['coal', 'silver', 'gold'];

/** Resource hidden in the cell with the map char, or null. */
export function getResource(char: string) {
  return RESOURCES.find((resource) => LEVEL_CHARS[resource] === char) ?? null;
}
