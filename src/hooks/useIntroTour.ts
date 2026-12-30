import { router } from 'expo-router';
import { useEffect } from 'react';

import { INTRO_STEPS, type IntroPath } from '@/constants/introSteps';
import { INTRO_LEVEL } from '@/constants/levels';
import { useShownIntroStep } from '@/hooks/useShownIntroStep';
import { useIntroStore, useSettingsStore } from '@/store';

const PATH_DEPTHS: Record<IntroPath, number> = {
  '/': 0,
  '/play': 1,
  '/settings': 1,
  '/guide': 1,
  '/shop': 2,
  '/inventory': 2,
};

/** Returns `false` if the screen is already open. */
const openScreen = (from: IntroPath, to: IntroPath) => {
  if (from === to) return false;

  if (PATH_DEPTHS[to] < PATH_DEPTHS[from]) router.dismissTo(to);
  else router.push(to);
  return true;
};

/** The offer of the menu tour, the step on display and the moves between the steps. */
export function useIntroTour() {
  const introSeen = useSettingsStore((state) => state.introSeen);
  const markIntroSeen = useSettingsStore((state) => state.markIntroSeen);
  const reset = useSettingsStore((state) => state.resetIntro);
  const index = useIntroStore((state) => state.index);
  const isMoving = useIntroStore((state) => state.isMoving);
  const goTo = useIntroStore((state) => state.goTo);
  const arrive = useIntroStore((state) => state.arrive);
  const setDetour = useIntroStore((state) => state.setDetour);
  const offersDive = useIntroStore((state) => state.offersDive);
  const setOffersDive = useIntroStore((state) => state.setOffersDive);
  const { step, tourStep, paused, pathname, offset, isLast } = useShownIntroStep();

  useEffect(() => {
    if (isMoving && tourStep?.path === pathname) arrive();
  }, [isMoving, tourStep, pathname, arrive]);

  const start = () => {
    markIntroSeen();
    goTo(0);
  };

  const stop = () => {
    const isMovingHome = !paused && tourStep !== null && openScreen(tourStep.path, '/');
    goTo(null, isMovingHome);
  };

  const next = () => {
    if (paused) {
      setDetour(pathname, offset + 1);
    } else if (index === null || isLast) {
      stop();
      setOffersDive(true);
    } else {
      const isOpening = openScreen(INTRO_STEPS[index].path, INTRO_STEPS[index + 1].path);
      goTo(index + 1, isOpening);
    }
  };

  return {
    asks: !introSeen,
    isRunning: index !== null,
    step,
    isLast,
    canSkip: paused || !isLast,
    start,
    decline: markIntroSeen,
    next,
    stop,
    reset,
    offersDive,
    acceptDive: () => {
      setOffersDive(false);
      router.push({ pathname: '/game', params: { level: INTRO_LEVEL } });
    },
    declineDive: () => setOffersDive(false),
  };
}
