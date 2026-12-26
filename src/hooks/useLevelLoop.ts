import { useState } from 'react';

import { createGameLoop } from '@engine/loop/createGameLoop';

import level from '@assets/levels/level_1.json';
import type { Direction } from '@/components/DirectionPad';
import { createGameEntities } from '@/game/entities';

/** The level's game loop, created once per mount, and the control inputs into it. */
export function useLevelLoop() {
  const [{ loop, setDirection, setDrilling, setBoosting }] = useState(() => {
    const entities = createGameEntities(level.map);

    return {
      loop: createGameLoop(entities),
      setDirection: (direction: Direction) => {
        entities.direction = direction;
      },
      setDrilling: (drilling: boolean) => {
        entities.submarine.drilling = drilling;
      },
      setBoosting: (boosting: boolean) => {
        entities.submarine.boosting = boosting;
      },
    };
  });

  return { loop, setDirection, setDrilling, setBoosting };
}
