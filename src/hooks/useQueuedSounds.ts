import { useEffect } from 'react';

import { useSoundEffects } from '@engine/audio/hooks/useSoundEffects';
import type { GameLoop } from '@engine/loop/createGameLoop';

import type { LevelSound, GameEntities } from '@/game/entities';
import { SOUNDS_LEVEL } from '@/store';

const EFFECTS: Record<LevelSound, string> = {
  groundBreak: 'groundBreak',
  pickup: 'pickup',
  mineExplosion: 'mineExplosion',
  radarPing: 'radarPing',
  oilSpill: 'oilSpill',
  airRelease: 'airRelease',
};
const LOOPED: LevelSound[] = [];

/** Plays the sounds the systems queued while digging, hitting mines or scanning. */
export function useQueuedSounds(loop: GameLoop<GameEntities>) {
  const { playSound } = useSoundEffects(EFFECTS, LOOPED, SOUNDS_LEVEL);

  useEffect(
    () =>
      loop.subscribe(() => {
        loop.entities.sounds.splice(0).forEach((sound) => playSound(sound));
      }),
    [loop, playSound],
  );
}
