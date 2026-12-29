import { useEffect, useState } from 'react';
import { Animated, PixelRatio } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';
import { useUiScale } from '@engine/ui/useUiScale';

import type { GameEntities } from '@/game/entities';

const GAP = 4; // dp

/** World point, `y` as drawn (down). */
export type GetWorldPoint = (entities: GameEntities) => { x: number; y: number };

const getOffset = (
  { entities }: GameLoop<GameEntities>,
  getPoint: GetWorldPoint,
  uiScale: number,
) => {
  const { camera } = entities;
  const point = getPoint(entities);
  const scale = camera.scale / uiScale;

  return {
    x: PixelRatio.roundToNearestPixel((point.x - camera.x) * scale),
    y: PixelRatio.roundToNearestPixel((point.y + camera.y) * scale - GAP),
  };
};

/**
 * Offset (virtual UI px) from the bottom left of the game view to just above the world point.
 * The native driver follows the camera without React renders but doesn't move the touch area, so
 * pressable content needs `useNativeDriver` off. That re-renders the anchor on every camera move:
 * mount it only while its content shows.
 */
export function useWorldAnchor(
  loop: GameLoop<GameEntities>,
  getPoint: GetWorldPoint,
  useNativeDriver: boolean,
) {
  const uiScale = useUiScale();
  const [offset] = useState(
    () => new Animated.ValueXY(getOffset(loop, getPoint, uiScale), { useNativeDriver }),
  );

  useEffect(() => {
    let lastX = NaN;
    let lastY = NaN;

    const follow = () => {
      const { x, y } = getOffset(loop, getPoint, uiScale);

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
