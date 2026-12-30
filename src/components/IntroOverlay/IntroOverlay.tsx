import { useTranslation } from 'react-i18next';

import { UiScaleView } from '@engine/ui/UiScaleView';

import type { IntroPath } from '@/constants/introSteps';
import { useIntroTour } from '@/hooks/useIntroTour';
import { IntroControls } from './IntroControls';

/** Screens with a narrow centered menu, which leaves room beside it. */
const SIDE_PATHS: IntroPath[] = ['/', '/play', '/settings'];

/** The card of the running tour, over every screen. */
export function IntroOverlay() {
  const { t } = useTranslation();
  const { step, isLast, canSkip, next, stop } = useIntroTour();

  if (!step) return null;

  return (
    <UiScaleView>
      <IntroControls
        message={t(`intro.steps.${step.id}`)}
        placement={SIDE_PATHS.includes(step.path) ? 'side' : 'bottom'}
        isLast={isLast}
        canSkip={canSkip}
        onNext={next}
        onSkip={stop}
      />
    </UiScaleView>
  );
}
