/** Share (0–1) of the gap to a target to close in `delta` ms; larger `duration` ms lags more. */
export const getEaseFactor = (delta: number, duration: number) => 1 - Math.exp(-delta / duration);
