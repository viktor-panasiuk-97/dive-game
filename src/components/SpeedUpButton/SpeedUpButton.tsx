import { HoldIconButton } from '@/components/HoldIconButton';

const BUTTON_SIZE = 112; // dp

type SpeedUpButtonProps = {
  onPressedChange: (pressed: boolean) => void;
};

export function SpeedUpButton({ onPressedChange }: SpeedUpButtonProps) {
  return (
    <HoldIconButton
      icon="speedUp"
      size={BUTTON_SIZE}
      spinsWhenPressed
      onPressedChange={onPressedChange}
    />
  );
}
