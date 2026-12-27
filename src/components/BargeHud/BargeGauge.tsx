import type { GameLoop } from '@engine/loop/createGameLoop';

import { ICON_COLUMNS } from '@/components/BarIcon';
import { FILL_COLORS } from '@/components/ProgressBar';
import { RingIcon } from '@/components/RingIcon';
import type { GameEntities } from '@/game/entities';
import { FULL_PROGRESS, LOW_PROGRESS } from '@/constants/blink';
import { useThrottledLoopValue } from '@/hooks/useThrottledLoopValue';

const GAUGE_SCALE = 0.65;

type BargeGaugeProps = {
  loop: GameLoop<GameEntities>;
  variant: keyof typeof FILL_COLORS;
  selectPercent: (loop: GameLoop<GameEntities>) => number;
};

export function BargeGauge({ loop, variant, selectPercent }: BargeGaugeProps) {
  const percent = useThrottledLoopValue(loop, selectPercent);

  return (
    <RingIcon
      scale={GAUGE_SCALE}
      column={ICON_COLUMNS[variant]}
      color={FILL_COLORS[variant]}
      progress={percent / 100}
      isSteady
      {...(variant === 'capacity' ? { blinkAbove: FULL_PROGRESS } : { blinkBelow: LOW_PROGRESS })}
    />
  );
}
