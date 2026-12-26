import { useState } from 'react';

import { createGameLoop } from '@engine/loop/createGameLoop';

import level from '@assets/levels/level_1.json';
import type { Direction } from '@/components/DirectionPad';
import { createGameEntities } from '@/game/entities';

/** The level's game loop, created once per mount, and the direction pad input into it. */
export function useLevelLoop() {
  const [{ loop, setDirection }] = useState(() => {
    const entities = createGameEntities(level.map);

    return {
      loop: createGameLoop(entities),
      setDirection: (direction: Direction) => {
        entities.direction = direction;
      },
    };
  });

  return { loop, setDirection };
}
