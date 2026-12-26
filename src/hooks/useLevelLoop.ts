import { useState } from 'react';

import { createGameLoop } from '@engine/loop/createGameLoop';

import groundTypes from '@assets/ground_types.json';
import level from '@assets/levels/level_1.json';
import type { Direction } from '@/components/DirectionPad';
import { createGameEntities } from '@/game/entities';
import { getGroundTypes } from '@/utils/getGroundTypes';
import { hideResources, type ResourceRule } from '@/utils/hideResources';

/** The level's game loop, created once per mount, and the control inputs into it. */
export function useLevelLoop() {
  const [{ loop, setDirection, setDrilling, setBoosting }] = useState(() => {
    const rules = groundTypes.resources as ResourceRule[];
    const entities = createGameEntities(
      hideResources(level.map, rules, Math.random),
      getGroundTypes(level.map),
    );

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
