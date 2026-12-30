import { createContext, type ReactNode, use } from 'react';
import { type StyleProp, View, type ViewStyle } from 'react-native';

import { type ArrowSide, IntroArrow } from '@/components/IntroArrow';
import type { DiveTarget } from '@/constants/diveSteps';

export const DiveTargetContext = createContext<DiveTarget | null>(null);

type DivePointerProps = {
  children: ReactNode;
  target: DiveTarget;
  /** Side of the child the arrow is on. */
  side: ArrowSide;
  style?: StyleProp<ViewStyle>;
};

/** Points at the child while the introduction dive explains it. */
export function DivePointer({ children, target, side, style }: DivePointerProps) {
  const active = use(DiveTargetContext) === target;

  return (
    <View style={style}>
      {children}
      {active && <IntroArrow side={side} />}
    </View>
  );
}
