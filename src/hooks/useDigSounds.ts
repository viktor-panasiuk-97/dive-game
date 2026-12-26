import { useEffect } from 'react';

import { useSoundEffects } from '@engine/audio/hooks/useSoundEffects';
import type { SoundLevelSource } from '@engine/audio/types';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { DigSound, GameEntities } from '@/game/entities';

const EFFECTS: Record<DigSound, string> = {
  groundBreak: 'groundBreak',
  pickup: 'pickup',
  mineExplosion: 'mineExplosion',
};
const LOOPED: DigSound[] = [];
const FULL_LEVEL: SoundLevelSource = { getLevel: () => 100, subscribe: () => () => {} };

/** Plays the sounds the systems queued while digging or hitting mines. */
export function useDigSounds(loop: GameLoop<GameEntities>) {
  const { playSound } = useSoundEffects(EFFECTS, LOOPED, FULL_LEVEL);

  useEffect(
    () =>
      loop.subscribe(() => {
        loop.entities.sounds.splice(0).forEach((sound) => playSound(sound));
      }),
    [loop, playSound],
  );
}
