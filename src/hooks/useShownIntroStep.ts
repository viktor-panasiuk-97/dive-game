import { usePathname } from 'expo-router';

import { INTRO_STEPS } from '@/constants/introSteps';
import { useIntroStore } from '@/store';

/**
 * The step on display. The tour pauses when another screen gets opened: that screen's own steps
 * are shown once, then nothing until the player is back.
 */
export function useShownIntroStep() {
  const pathname = usePathname();
  const index = useIntroStore((state) => state.index);
  const isMoving = useIntroStore((state) => state.isMoving);
  const detour = useIntroStore((state) => state.detour);

  const tourStep = index === null ? null : INTRO_STEPS[index];
  const paused = tourStep !== null && !isMoving && tourStep.path !== pathname;
  const offset = detour?.path === pathname ? detour.offset : 0;
  const screenSteps = paused ? INTRO_STEPS.filter((item) => item.path === pathname) : [];

  return {
    step: paused ? (screenSteps[offset] ?? null) : tourStep,
    tourStep,
    paused,
    pathname,
    offset,
    isLast: paused ? offset >= screenSteps.length - 1 : index === INTRO_STEPS.length - 1,
  };
}
