import { useEffect } from 'react';

import { useSoundPlayer } from '@engine/audio/hooks';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';

const DRILL_FADE = 0.25; // s

/**
 * Loops the background drone, the swim sound while the submarine is steered, and the drill
 * sound, faded in and out, while it drills.
 */
export function useLevelSounds(loop: GameLoop<GameEntities>) {
  const drone = useSoundPlayer('deepDrone', { loop: true });
  const swim = useSoundPlayer('submarineSwim', { loop: true });

  const drill = useSoundPlayer('submarineDrill', { loop: true });

  useEffect(() => {
    drone.current?.play();
  }, [drone]);

  useEffect(() => {
    let drilling = false;
    let pauseTimeout: ReturnType<typeof setTimeout> | undefined;

    drill.current?.setVolume(0);

    const unsubscribe = loop.subscribe(() => {
      if (loop.entities.submarine.drilling === drilling) return;

      drilling = loop.entities.submarine.drilling;
      clearTimeout(pauseTimeout);

      if (drilling) {
        drill.current?.play();
        drill.current?.setVolume(1, DRILL_FADE);
      } else {
        drill.current?.setVolume(0, DRILL_FADE);
        pauseTimeout = setTimeout(() => drill.current?.pause(), DRILL_FADE * 1000);
      }
    });

    return () => {
      clearTimeout(pauseTimeout);
      unsubscribe();
    };
  }, [loop, drill]);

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
