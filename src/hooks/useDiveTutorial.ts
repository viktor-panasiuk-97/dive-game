import { useEffect, useState } from 'react';

import type { GameLoop } from '@engine/loop/createGameLoop';

import { DIVE_STEPS } from '@/constants/diveSteps';
import { INTRO_LEVEL } from '@/constants/levels';
import type { GameEntities } from '@/game/entities';

/** The step of the introduction dive on display, `null` in other levels and once skipped. */
export function useDiveTutorial(loop: GameLoop<GameEntities>) {
  const [index, setIndex] = useState<number | null>(() =>
    loop.entities.levelId === INTRO_LEVEL ? 0 : null,
  );
  const step = index === null ? null : DIVE_STEPS[index];
  const isLast = index === DIVE_STEPS.length - 1;

  useEffect(() => {
    if (!step || !('isDone' in step)) return;

    if ('mutatePrepare' in step) step.mutatePrepare(loop.entities);

    const { x, y } = loop.entities.submarine;
    const start = { x, y, radar: loop.entities.radar };

    return loop.subscribe(() => {
      if (step.isDone(loop.entities, start)) setIndex(DIVE_STEPS.indexOf(step) + 1);
    });
  }, [loop, step]);

  return {
    step,
    isLast,
    isTask: !!step && 'isDone' in step,
    target: step && 'target' in step ? step.target : null,
    next: () => setIndex((current) => (current === null ? null : current + 1)),
    skip: () => setIndex(null),
  };
}
