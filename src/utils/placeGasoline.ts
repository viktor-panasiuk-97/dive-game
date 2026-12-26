import { LEVEL_CHARS } from '@/game/chars';
import { isPlainGround } from './isGround';

const GASOLINE_CHANCE = 0.01; // per plain ground cell

/** The map with gasoline cans randomly put in plain ground cells; `random` returns 0 to 1. */
export function placeGasoline(map: readonly string[], random: () => number) {
  return map.map((row) =>
    Array.from(row, (char) =>
      isPlainGround(char) && random() < GASOLINE_CHANCE ? LEVEL_CHARS.gasoline : char,
    ).join(''),
  );
}
