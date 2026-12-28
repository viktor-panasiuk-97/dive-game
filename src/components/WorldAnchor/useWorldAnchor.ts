import { useEffect, useState } from 'react';
import { Animated, PixelRatio } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';
import { useUiScale } from '@engine/ui/useUiScale';

import type { GameEntities } from '@/game/entities';

const GAP = 4; // dp

/** World point, `y` as drawn (down). */
export type GetWorldPoint = (entities: GameEntities) => { x: number; y: number };

/**
 * Offset (virtual UI px) from the bottom left of the game view to just above the world point.
 * Follows the camera without React renders. The native driver doesn't move the touch area,
 * so pressable content needs `useNativeDriver` off.
 */
export function useWorldAnchor(
  loop: GameLoop<GameEntities>,
  getPoint: GetWorldPoint,
  useNativeDriver: boolean,
) {
  const uiScale = useUiScale();
  const [offset] = useState(() => new Animated.ValueXY({ x: 0, y: 0 }, { useNativeDriver }));

  useEffect(() => {
    let lastX = NaN;
    let lastY = NaN;

    const follow = () => {
      const { camera } = loop.entities;
      const point = getPoint(loop.entities);
      const scale = camera.scale / uiScale;
      const x = PixelRatio.roundToNearestPixel((point.x - camera.x) * scale);
      const y = PixelRatio.roundToNearestPixel((point.y + camera.y) * scale - GAP);

      if (x === lastX && y === lastY) return;

      lastX = x;
      lastY = y;
      offset.setValue({ x, y });
    };

    follow();

    return loop.subscribe(follow);
  }, [loop, getPoint, offset, uiScale]);

  return offset;
}
