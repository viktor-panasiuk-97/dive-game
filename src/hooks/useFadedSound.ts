import { type RefObject, useEffect } from 'react';

import type { SoundPlayer } from '@engine/audio/soundPlayer';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { getSoundsLevel } from '@/store';

type SoundTune = {
  /** 0–1 of the sound's level. */
  volume: number;
  /** Playback rate. */
  rate: number;
};

const DEFAULT_TUNE: SoundTune = { volume: 1, rate: 1 };
const getDefaultTune = () => DEFAULT_TUNE;

/**
 * Plays the sound, faded in and out, while `isActive` returns true, at the volume and rate of
 * `getTune`, which must return the same object while they don't change. Stops while `paused`.
 */
export function useFadedSound(
  loop: GameLoop<GameEntities>,
  player: RefObject<SoundPlayer | null>,
  isActive: (entities: GameEntities) => boolean,
  fade: number, // s
  paused: boolean,
  getTune: (entities: GameEntities) => SoundTune = getDefaultTune,
) {
  useEffect(() => {
    if (paused) return;

    const sound = player.current;
    let active = false;
    let tune: SoundTune | undefined;
    let pauseTimeout: ReturnType<typeof setTimeout> | undefined;

    player.current?.setVolume(0);

    const unsubscribe = loop.subscribe(() => {
      const nextActive = isActive(loop.entities);
      const nextTune = getTune(loop.entities);
      const isToggled = nextActive !== active;

      if (!isToggled && nextTune === tune) return;

      active = nextActive;
      tune = nextTune;
      player.current?.setPlaybackRate(tune.rate);

      if (active) {
        clearTimeout(pauseTimeout);
        player.current?.play();
        player.current?.setVolume((tune.volume * getSoundsLevel()) / 100, fade);
      } else if (isToggled) {
        player.current?.setVolume(0, fade);
        pauseTimeout = setTimeout(() => player.current?.pause(), fade * 1000);
      }
    });

    return () => {
      clearTimeout(pauseTimeout);
      unsubscribe();
      sound?.pause();
    };
  }, [loop, player, isActive, fade, getTune, paused]);
}
