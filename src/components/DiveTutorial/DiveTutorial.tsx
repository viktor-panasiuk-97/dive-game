import { useTranslation } from 'react-i18next';

import { UiScaleView } from '@engine/ui/UiScaleView';

import { IntroControls } from '@/components/IntroOverlay';
import type { useDiveTutorial } from '@/hooks/useDiveTutorial';
import captain from '@assets/images/ui/captain.webp';

type DiveTutorialProps = {
  tutorial: ReturnType<typeof useDiveTutorial>;
};

/** The card of the introduction dive; a task's one leaves the controls free. */
export function DiveTutorial({ tutorial }: DiveTutorialProps) {
  const { t } = useTranslation();
  const { step, isTask, isLast, next, skip } = tutorial;

  if (!step) return null;

  return (
    <UiScaleView pointerEvents="box-none">
      <IntroControls
        message={t(`intro.dive.${step.id}`)}
        portrait={captain}
        placement="dive"
        isLast={false}
        canSkip={!isLast}
        onNext={isTask ? undefined : next}
        onSkip={skip}
      />
    </UiScaleView>
  );
}
