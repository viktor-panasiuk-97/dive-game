import { FISH, FISH_KINDS, FISH_SIZES, FISH_SPEEDS, type FishKind } from '@/constants/fish';
import { LEVEL_CHARS } from '@/game/chars';

const MIN_PATROL = 10; // columns
const MAX_PATROL = 15; // columns

export type FishStart = {
  kind: FishKind;
  column: number;
  level: number;
  /** Multiplier of the kind's width. */
  size: number;
  /** World px / ms. */
  speed: number;
  /** Ends of the patrol, columns. */
  from: number;
  to: number;
};

/** The map with water in place of the fish chars, and the fish with their random sizes, speeds and patrols. */
export function extractFish(map: readonly string[], random: () => number) {
  const fish: FishStart[] = [];
  const water = map.map((row, rowIndex) =>
    Array.from(row, (char, column) => {
      const kind = FISH_KINDS.find((name) => FISH[name].char === char);

      if (!kind) return char;

      const patrol = MIN_PATROL + Math.floor(random() * (MAX_PATROL - MIN_PATROL + 1));
      const to = Math.min(column + patrol, row.length - 1);

      const size = FISH_SIZES[Math.floor(random() * FISH_SIZES.length)];

      const speed = FISH[kind].speed * FISH_SPEEDS[Math.floor(random() * FISH_SPEEDS.length)];

      fish.push({
        kind,
        column,
        level: map.length - 1 - rowIndex,
        size,
        speed,
        from: to - patrol,
        to,
      });

      return LEVEL_CHARS.water;
    }).join(''),
  );

  return { map: water, fish };
}
