import { useEffect } from 'react';

import { useSoundEffects } from '@engine/audio/hooks/useSoundEffects';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { DigSound, GameEntities } from '@/game/entities';
import { SOUNDS_LEVEL } from '@/store';

const EFFECTS: Record<DigSound, string> = {
  groundBreak: 'groundBreak',
  pickup: 'pickup',
  mineExplosion: 'mineExplosion',
};
const LOOPED: DigSound[] = [];

/** Plays the sounds the systems queued while digging or hitting mines. */
export function useDigSounds(loop: GameLoop<GameEntities>) {
  const { playSound } = useSoundEffects(EFFECTS, LOOPED, SOUNDS_LEVEL);

  useEffect(
    () =>
      loop.subscribe(() => {
        loop.entities.sounds.splice(0).forEach((sound) => playSound(sound));
      }),
    [loop, playSound],
  );
}
