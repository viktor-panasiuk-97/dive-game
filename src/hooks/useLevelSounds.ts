import { useEffect } from 'react';

import { useSoundPlayer } from '@engine/audio/hooks';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';

/** Loops the background drone, and the swim sound while the submarine is steered. */
export function useLevelSounds(loop: GameLoop<GameEntities>) {
  const drone = useSoundPlayer('deepDrone', { loop: true });
  const swim = useSoundPlayer('submarineSwim', { loop: true });

  useEffect(() => {
    drone.current?.play();
  }, [drone]);

  useEffect(
    () =>
      loop.subscribe(() => {
        const { x, y } = loop.entities.direction;

        if (x !== 0 || y !== 0) swim.current?.play();
        else swim.current?.pause();
      }),
    [loop, swim],
  );
}
