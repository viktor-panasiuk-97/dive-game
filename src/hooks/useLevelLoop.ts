import { useState } from 'react';

import { createGameLoop } from '@engine/loop/createGameLoop';

import level from '@assets/levels/level_1.json';
import { BOATS } from '@/constants/boats';
import { RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import type { Direction } from '@/components/DirectionPad';
import { createGameEntities } from '@/game/entities';
import { useInventoryStore } from '@/store';
import { getBestBoat } from '@/utils/getBestBoat';
import { getGroundTypes } from '@/utils/getGroundTypes';
import { hideResources } from '@/utils/hideResources';

const RESOURCE_RULES = RESOURCE_NAMES.map((type) => ({ type, ...RESOURCES[type] }));

/** The level's game loop, created once per mount, and the control inputs into it. */
export function useLevelLoop() {
  const [{ loop, setDirection, setDrilling, setBoosting }] = useState(() => {
    const entities = createGameEntities(
      hideResources(level.map, RESOURCE_RULES, Math.random),
      getGroundTypes(level.map),
      BOATS[getBestBoat(useInventoryStore.getState().boats)],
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
