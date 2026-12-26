import { type RefObject, useEffect } from 'react';

import type { SoundPlayer } from '@engine/audio/soundPlayer';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';

/** Plays the sound, faded in and out, while `isActive` returns true. */
export function useFadedSound(
  loop: GameLoop<GameEntities>,
  player: RefObject<SoundPlayer | null>,
  isActive: (entities: GameEntities) => boolean,
  fade: number, // s
) {
  useEffect(() => {
    let active = false;
    let pauseTimeout: ReturnType<typeof setTimeout> | undefined;

    player.current?.setVolume(0);

    const unsubscribe = loop.subscribe(() => {
      if (isActive(loop.entities) === active) return;

      active = !active;
      clearTimeout(pauseTimeout);

      if (active) {
        player.current?.play();
        player.current?.setVolume(1, fade);
      } else {
        player.current?.setVolume(0, fade);
        pauseTimeout = setTimeout(() => player.current?.pause(), fade * 1000);
      }
    });

    return () => {
      clearTimeout(pauseTimeout);
      unsubscribe();
    };
  }, [loop, player, isActive, fade]);
}
