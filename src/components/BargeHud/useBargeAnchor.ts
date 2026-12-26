import { useEffect, useState } from 'react';
import { Animated, PixelRatio } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import { getBargeRect, getBargeTop } from '@/game/draw/barge';
import type { GameEntities } from '@/game/entities';

const GAP = 4; // dp

/**
 * Native-driven offset (dp) from the bottom left of the game view to the point just above the
 * middle of the barge. Follows the camera without React renders.
 */
export function useBargeAnchor(loop: GameLoop<GameEntities>) {
  const [offset] = useState(() => new Animated.ValueXY({ x: 0, y: 0 }, { useNativeDriver: true }));

  useEffect(() => {
    let lastX = NaN;
    let lastY = NaN;

    const follow = () => {
      const { camera, map } = loop.entities;
      const barge = getBargeRect(map);
      const x = PixelRatio.roundToNearestPixel(
        (barge.x + barge.width / 2 - camera.x) * camera.scale,
      );
      const y = PixelRatio.roundToNearestPixel((getBargeTop(map) + camera.y) * camera.scale - GAP);

      if (x === lastX && y === lastY) return;

      lastX = x;
      lastY = y;
      offset.setValue({ x, y });
    };

    follow();

    return loop.subscribe(follow);
  }, [loop, offset]);

  return offset;
}
