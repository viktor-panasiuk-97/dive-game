import { type ComponentRef, useRef, useState } from 'react';
import type { View } from 'react-native';

export type Anchor = { x: number; y: number; width: number; height: number }; // window px

/** Measures the view of `ref` on `open`, so a tooltip can be placed next to it. */
export function useTooltipAnchor() {
  const ref = useRef<ComponentRef<typeof View>>(null);
  const [anchor, setAnchor] = useState<Anchor | null>(null);

  return {
    ref,
    anchor,
    open: () =>
      ref.current?.measureInWindow((x, y, width, height) => setAnchor({ x, y, width, height })),
    close: () => setAnchor(null),
  };
}
