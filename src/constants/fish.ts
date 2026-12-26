/** Every fish kind, with its level map char and row in the fish sheet. */
export const FISH = {
  mackerel: { char: '1', row: 0, width: 150, speed: 0.12 }, // world px, world px / ms
  pufferfish: { char: '2', row: 1, width: 140, speed: 0.06 },
  manta: { char: '3', row: 2, width: 260, speed: 0.09 },
  anglerfish: { char: '4', row: 3, width: 180, speed: 0.07 },
  swordfish: { char: '5', row: 4, width: 250, speed: 0.18 },
  shark: { char: '6', row: 5, width: 300, speed: 0.14 },
} as const;

/** Size multipliers of a kind's width, in the proportions of the plant sizes. */
export const FISH_SIZES = [0.72, 1, 1.28];

/** Multipliers of a kind's speed. */
export const FISH_SPEEDS = [0.7, 1, 1.3];

export type FishKind = keyof typeof FISH;

export const FISH_KINDS = Object.keys(FISH) as FishKind[];
