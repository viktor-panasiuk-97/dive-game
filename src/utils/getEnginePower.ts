const NORMAL_ENGINE_POWER = 100; // kW

/** Power (kW) of an engine with the swim speed multiplier. */
export function getEnginePower(engine: number) {
  return Math.round(engine * NORMAL_ENGINE_POWER);
}
