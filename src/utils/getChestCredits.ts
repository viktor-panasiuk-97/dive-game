const DEPTH_GAIN = 0.01; // part of the base value per meter
const SPREAD = 0.25; // part of the value, both ways

/** Credits in a chest found `depth` m deep, `base` being the level's average; `random` returns 0 to 1. */
export function getChestCredits(base: number, depth: number, random: () => number) {
  const factor = 1 - SPREAD + random() * SPREAD * 2;

  return Math.round(base * (1 + depth * DEPTH_GAIN) * factor);
}
