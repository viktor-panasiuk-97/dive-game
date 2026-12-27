const SLOWDOWN_PER_TONNE = 0.3; // part of the speed
const MIN_FACTOR = 0.3; // part of the speed

/** Part of the swim speed left with `load` kg of cargo. */
export function getLoadSpeedFactor(load: number) {
  return Math.max(MIN_FACTOR, 1 - (SLOWDOWN_PER_TONNE * load) / 1000);
}
