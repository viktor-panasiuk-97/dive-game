import { useState } from 'react';

import { createGameLoop } from '@engine/loop/createGameLoop';

import level from '@assets/levels/level_1.json';
import { RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import type { Direction } from '@/components/DirectionPad';
import { CELL_SIZE, createGameEntities, RADAR_PULSE_WEAR, SUBMARINE_SIZE } from '@/game/entities';
import { useInventoryStore } from '@/store';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getSubmarineModules } from '@/utils/getSubmarineModules';
import { getGroundTypes } from '@/utils/getGroundTypes';
import { hideResources } from '@/utils/hideResources';
import { placeGasoline } from '@/utils/placeGasoline';
import { shapeTerrain } from '@/utils/shapeTerrain';

const RESOURCE_RULES = RESOURCE_NAMES.map((type) => ({ type, ...RESOURCES[type] }));

/** The level's game loop, created once per mount, and the control inputs into it. */
export function useLevelLoop() {
  const [{ loop, setDirection, setBoosting, startRadar }] = useState(() => {
    const map = shapeTerrain(level.map, Math.random);
    const { selectedBoat, selectedSubmarine, upgrades, boatUpgrades } =
      useInventoryStore.getState();
    const entities = createGameEntities(
      placeGasoline(hideResources(map, RESOURCE_RULES, Math.random), Math.random),
      getGroundTypes(map),
      getBoatConfig(selectedBoat, boatUpgrades[selectedBoat]),
      getSubmarineModules(selectedSubmarine, upgrades[selectedSubmarine]),
    );

    return {
      loop: createGameLoop(entities),
      setDirection: (direction: Direction) => {
        entities.direction = direction;
      },
      setBoosting: (boosting: boolean) => {
        entities.submarine.boosting = boosting;
      },
      startRadar: () => {
        if (entities.radarHealth <= 0) return;

        entities.radarHealth = Math.max(0, entities.radarHealth - RADAR_PULSE_WEAR);

        const { x, y } = entities.submarine;

        const column = Math.floor((x + SUBMARINE_SIZE / 2) / CELL_SIZE);
        const row = Math.floor((y + SUBMARINE_SIZE / 2) / CELL_SIZE);

        entities.radar = {
          x: (column + 0.5) * CELL_SIZE,
          y: (row + 0.5) * CELL_SIZE,
          radius: 0,
        };
      },
    };
  });

  return { loop, setDirection, setBoosting, startRadar };
}
