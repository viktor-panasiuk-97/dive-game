import { useState } from 'react';

import { createGameLoop } from '@engine/loop/createGameLoop';

import level from '@assets/levels/level_1.json';
import { BOATS } from '@/constants/boats';
import { RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import type { Direction } from '@/components/DirectionPad';
import { createGameEntities } from '@/game/entities';
import { useInventoryStore } from '@/store';
import { getBestBoat } from '@/utils/getBestBoat';
import { getModuleValue } from '@/utils/getModuleValue';
import { getGroundTypes } from '@/utils/getGroundTypes';
import { hideResources } from '@/utils/hideResources';
import { placeGasoline } from '@/utils/placeGasoline';
import { shapeTerrain } from '@/utils/shapeTerrain';

const RESOURCE_RULES = RESOURCE_NAMES.map((type) => ({ type, ...RESOURCES[type] }));

/** The level's game loop, created once per mount, and the control inputs into it. */
export function useLevelLoop() {
  const [{ loop, setDirection, setBoosting }] = useState(() => {
    const map = shapeTerrain(level.map, Math.random);
    const { boats, selectedSubmarine, upgrades } = useInventoryStore.getState();
    const entities = createGameEntities(
      placeGasoline(hideResources(map, RESOURCE_RULES, Math.random), Math.random),
      getGroundTypes(map),
      BOATS[getBestBoat(boats)],
      getModuleValue(selectedSubmarine, 'drill', upgrades[selectedSubmarine]?.drill ?? 0),
    );

    return {
      loop: createGameLoop(entities),
      setDirection: (direction: Direction) => {
        entities.direction = direction;
      },
      setBoosting: (boosting: boolean) => {
        entities.submarine.boosting = boosting;
      },
    };
  });

  return { loop, setDirection, setBoosting };
}
