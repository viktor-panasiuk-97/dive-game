import type { ComponentType, ReactNode } from 'react';

import { RING_ICON_CIRCLE_SIZE, RingIcon } from '@/components/RingIcon';
import { ModuleGlyph } from './ModuleGlyph';

const SCALE = 0.7; // of the health icon
const RING_COLOR = '#e53935';

export const MODULE_CIRCLE_SIZE = RING_ICON_CIRCLE_SIZE * SCALE; // dp

type ModuleIconProps = {
  Glyph: ComponentType<{ color: string }>;
  progress: number; // 0–1
  isDisabled: boolean;
  color?: string; // of the ring
  isBlinking?: boolean;
  background?: ReactNode;
};

export function ModuleIcon({ Glyph, isDisabled, color = RING_COLOR, ...ring }: ModuleIconProps) {
  return (
    <RingIcon {...ring} isDisabled={isDisabled} color={color} scale={SCALE}>
      <ModuleGlyph Glyph={Glyph} isDisabled={isDisabled} />
    </RingIcon>
  );
}
