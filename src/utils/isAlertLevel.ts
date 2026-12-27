export type AlertLevels = {
  blinkBelow?: number; // 0–1, inclusive
  blinkAbove?: number; // 0–1, inclusive
};

/** True when the progress reached one of the levels that were given. */
export const isAlertLevel = (progress: number, { blinkBelow, blinkAbove }: AlertLevels) =>
  (blinkBelow !== undefined && progress <= blinkBelow) ||
  (blinkAbove !== undefined && progress >= blinkAbove);
