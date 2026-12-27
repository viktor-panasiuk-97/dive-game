import { HoldIconButton } from '@/components/HoldIconButton';

type RadarButtonProps = {
  onPress: () => void;
};

/** Fires as soon as a finger touches it. */
export function RadarButton({ onPress }: RadarButtonProps) {
  return (
    <HoldIconButton
      icon="radar"
      onPressedChange={(pressed) => {
        if (pressed) onPress();
      }}
    />
  );
}
