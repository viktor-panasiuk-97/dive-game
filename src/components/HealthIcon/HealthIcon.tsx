import { RingIcon } from '@/components/RingIcon';

const SUBMARINE_COLUMN = 0;

type HealthIconProps = {
  progress: number; // 0–1
};

export function HealthIcon({ progress }: HealthIconProps) {
  return <RingIcon column={SUBMARINE_COLUMN} color="#4cd137" progress={progress} />;
}
