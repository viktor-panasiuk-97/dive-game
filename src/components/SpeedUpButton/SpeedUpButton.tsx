import { HoldIconButton } from '@/components/HoldIconButton';

type SpeedUpButtonProps = {
  onPressedChange: (pressed: boolean) => void;
};

export function SpeedUpButton({ onPressedChange }: SpeedUpButtonProps) {
  return <HoldIconButton icon="speedUp" onPressedChange={onPressedChange} />;
}
