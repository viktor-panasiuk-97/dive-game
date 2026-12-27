import { useEffect } from 'react';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { useProfileStore } from '@/store';

/** Adds the credits of the opened chests to the profile. */
export function useFoundCredits(loop: GameLoop<GameEntities>) {
  const addCredits = useProfileStore((state) => state.addCredits);

  useEffect(
    () =>
      loop.subscribe(() => {
        const { foundCredits } = loop.entities;

        if (!foundCredits) return;

        loop.entities.foundCredits = 0;
        addCredits(foundCredits);
      }),
    [loop, addCredits],
  );
}
