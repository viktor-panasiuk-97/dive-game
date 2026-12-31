import { LEVEL_CHARS } from '@/game/chars';

/** Whether the map char is a plant or decor, which goes away with the ground below it. */
export function isSeabedGrowth(char: string | undefined) {
  return (
    char === LEVEL_CHARS.plant || char === LEVEL_CHARS.decor || char === LEVEL_CHARS.decorRight
  );
}
