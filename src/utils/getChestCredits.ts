const BASE_CREDITS = 100;
const CREDITS_PER_METER = 10;
const SPREAD = 0.25; // part of the value, both ways

/** Credits in a chest found `depth` m deep; `random` returns 0 to 1. */
export function getChestCredits(depth: number, random: () => number) {
  const factor = 1 - SPREAD + random() * SPREAD * 2;

  return Math.round((BASE_CREDITS + depth * CREDITS_PER_METER) * factor);
}
