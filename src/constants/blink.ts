import type { CSSAnimationProperties } from 'react-native-reanimated';

export const LOW_PROGRESS = 0.2;
export const FULL_PROGRESS = 0.8;

export const BLINK: CSSAnimationProperties = {
  animationName: { from: { opacity: 1 }, to: { opacity: 0.2 } },
  animationDuration: 400, // ms
  animationIterationCount: 'infinite',
  animationDirection: 'alternate',
};
