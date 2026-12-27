import { useState } from 'react';

import { createGameLoop } from '@engine/loop/createGameLoop';

import level from '@assets/levels/level_1.json';
import { RESOURCE_NAMES, RESOURCES } from '@/constants/resources';
import type { Direction } from '@/components/DirectionPad';
import type { ShopItem } from '@/constants/shopItems';
import { LEVEL_CHARS } from '@/game/chars';
import { canRepair, mutateRepairModule } from '@/game/repairModule';
import { CELL_SIZE, createGameEntities, RADAR_PULSE_WEAR, SUBMARINE_SIZE } from '@/game/entities';
import { mutateResumeSnapshot } from '@/game/snapshot';
import { useInventoryStore, useSaveStore } from '@/store';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getSubmarineModules } from '@/utils/getSubmarineModules';
import { getGroundTypes } from '@/utils/getGroundTypes';
import { getRadarMarks } from '@/utils/getRadarMarks';
import { hideResources } from '@/utils/hideResources';
import { isGameOver } from '@/utils/isGameOver';
import { placeInGround } from '@/utils/placeInGround';
import { shapeTerrain } from '@/utils/shapeTerrain';

/** Put in the ground after the resources, in this order; `chance` is per plain ground cell. */
const GROUND_FINDS = [
  { char: LEVEL_CHARS.gasoline, chance: 0.01 },
  { char: LEVEL_CHARS.rock, chance: 0.03, underSurface: true },
  { char: LEVEL_CHARS.chest, chance: 0.005, underSurface: true },
];
const RESOURCE_RULES = RESOURCE_NAMES.map((type) => ({ type, ...RESOURCES[type] }));

/** The level's game loop, created once per mount, and the control inputs into it. */
export function useLevelLoop() {
  const [{ loop, boat, setDirection, setBoosting, startRadar, repair }] = useState(() => {
    const snapshot = useSaveStore.getState().snapshots.regular;
    const { selectedBoat, selectedSubmarine, upgrades, boatUpgrades, boatItems } =
      useInventoryStore.getState();
    const boatId = snapshot?.boat ?? selectedBoat;
    const submarineId = snapshot?.submarine ?? selectedSubmarine;
    const terrain = snapshot ? null : shapeTerrain(level.map, Math.random);
    const entities = createGameEntities(
      snapshot?.map ??
        GROUND_FINDS.reduce(
          (map, find) => placeInGround(map, find, Math.random),
          hideResources(terrain!, RESOURCE_RULES, Math.random),
        ),
      getGroundTypes(snapshot?.ground ?? terrain!),
      getBoatConfig(boatId, boatUpgrades[boatId]),
      submarineId,
      getSubmarineModules(submarineId, upgrades[submarineId]),
      boatItems[boatId] ?? {},
    );

    if (snapshot) mutateResumeSnapshot(entities, snapshot);

    return {
      loop: createGameLoop(entities),
      boat: boatId,
      setDirection: (direction: Direction) => {
        entities.direction = direction;
      },
      setBoosting: (boosting: boolean) => {
        entities.submarine.boosting = boosting;
      },
      repair: (item: ShopItem) => {
        if (!canRepair(entities, item)) return;

        mutateRepairModule(entities, item);
      },
      startRadar: () => {
        if (entities.radarHealth <= 0 || isGameOver(entities)) return;

        entities.radarHealth = Math.max(0, entities.radarHealth - RADAR_PULSE_WEAR);

        const { x, y } = entities.submarine;

        const column = Math.floor((x + SUBMARINE_SIZE / 2) / CELL_SIZE);
        const row = Math.floor((y + SUBMARINE_SIZE / 2) / CELL_SIZE);

        const center = { x: (column + 0.5) * CELL_SIZE, y: (row + 0.5) * CELL_SIZE };

        entities.radar = {
          ...center,
          radius: 0,
          marks: getRadarMarks(entities, center.x, center.y),
          blinkTime: 0,
        };
        entities.sounds.push('radarPing');
      },
    };
  });

  return { loop, boat, setDirection, setBoosting, startRadar, repair };
}
