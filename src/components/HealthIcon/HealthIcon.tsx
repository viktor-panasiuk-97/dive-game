import { RingIcon } from '@/components/RingIcon';
import { LOW_PROGRESS } from '@/constants/blink';
import { useIsDropping } from '@/hooks/useIsDropping';

const SUBMARINE_COLUMN = 0;

type HealthIconProps = {
  progress: number; // 0–1
};

export function HealthIcon({ progress }: HealthIconProps) {
  const isDropping = useIsDropping(progress);

  return (
    <RingIcon
      column={SUBMARINE_COLUMN}
      color="#4cd137"
      progress={progress}
      isBlinking={isDropping}
      blinkBelow={LOW_PROGRESS}
    />
  );
}
