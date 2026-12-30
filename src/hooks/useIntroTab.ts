import { useState } from 'react';

import type { IntroPath } from '@/constants/introSteps';
import { useShownIntroStep } from '@/hooks/useShownIntroStep';

/**
 * The screen's tab, which the tour switches while it runs. The tab stays after the tour moves on,
 * so a closing screen doesn't jump back.
 */
export function useIntroTab<T extends string>(path: IntroPath, initial: T) {
  const { step } = useShownIntroStep();
  const [selected, setSelected] = useState(initial);
  const tourTab = step?.path === path && 'tab' in step ? (step.tab as T) : null;

  if (tourTab !== null && tourTab !== selected) setSelected(tourTab);

  return [tourTab ?? selected, setSelected] as const;
}
