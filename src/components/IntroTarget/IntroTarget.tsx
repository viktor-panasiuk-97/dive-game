import type { ReactNode } from 'react';
import { View } from 'react-native';

import { type ArrowSide, IntroArrow } from '@/components/IntroArrow';
import type { IntroStepId } from '@/constants/introSteps';
import { useShownIntroStep } from '@/hooks/useShownIntroStep';

type IntroTargetProps = {
  children: ReactNode;
  /** The step that points at the child. */
  step: IntroStepId;
  /** Side of the child the arrow is on. */
  side?: ArrowSide;
};

export function IntroTarget({ children, step, side = 'left' }: IntroTargetProps) {
  const active = useShownIntroStep().step?.id === step;

  return (
    <View>
      {children}
      {active && <IntroArrow side={side} />}
    </View>
  );
}
