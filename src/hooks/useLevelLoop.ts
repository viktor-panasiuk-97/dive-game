import { useState } from 'react';

import { createGameLoop } from '@engine/loop/createGameLoop';
import { createHandlersProfiler } from '@engine/loop/handlersProfiler';

import type { Direction } from '@/components/DirectionPad';
import { type LevelId, LEVELS } from '@/constants/levels';
import type { ShopItem } from '@/constants/shopItems';
import { canRepair, mutateRepairModule } from '@/game/repairModule';
import { CELL_SIZE, createGameEntities, SUBMARINE_SIZE } from '@/game/entities';
import { mutateResumeSnapshot } from '@/game/snapshot';
import { SYSTEM_NAMES } from '@/game/systems';
import { useInventoryStore, useSaveStore } from '@/store';
import { createLevelMap } from '@/utils/createLevelMap';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getSubmarineModules } from '@/utils/getSubmarineModules';
import { CELL_DEPTH } from '@/utils/getDepth';
import { getGroundTypes } from '@/utils/getGroundTypes';
import { getRadarMarks } from '@/utils/getRadarMarks';
import { isGameOver } from '@/utils/isGameOver';

const PROFILER_ENABLED: boolean = false;

/** The game loop of the saved dive or of a new one in the level, created once per mount, and the control inputs into it. */
export function useLevelLoop(levelId: LevelId) {
  const [{ loop, boat, setDirection, setBoosting, startRadar, repair }] = useState(() => {
    const snapshot = useSaveStore.getState().snapshots.regular;
    const { selectedBoat, selectedSubmarine, upgrades, boatUpgrades, boatItems } =
      useInventoryStore.getState();
    const boatId = snapshot?.boat ?? selectedBoat;
    const submarineId = snapshot?.submarine ?? selectedSubmarine;
    const { map, terrain } = snapshot
      ? { map: snapshot.map, terrain: snapshot.ground }
      : createLevelMap(LEVELS[levelId], Math.random);
    const entities = createGameEntities(
      levelId,
      map,
      getGroundTypes(terrain),
      getBoatConfig(boatId, boatUpgrades[boatId]),
      submarineId,
      getSubmarineModules(submarineId, upgrades[submarineId]),
      boatItems[boatId] ?? {},
    );

    if (snapshot) mutateResumeSnapshot(entities, snapshot);

    const profiler = PROFILER_ENABLED ? createHandlersProfiler(SYSTEM_NAMES) : null;

    return {
      loop: createGameLoop(entities, { profiler }),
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

        entities.radarHealth = Math.max(0, entities.radarHealth - entities.submarine.radarWear);

        const { x, y, radarRange } = entities.submarine;
        const range = (radarRange / CELL_DEPTH) * CELL_SIZE;

        const column = Math.floor((x + SUBMARINE_SIZE / 2) / CELL_SIZE);
        const row = Math.floor((y + SUBMARINE_SIZE / 2) / CELL_SIZE);

        const center = { x: (column + 0.5) * CELL_SIZE, y: (row + 0.5) * CELL_SIZE };

        entities.radar = {
          ...center,
          radius: 0,
          range,
          marks: getRadarMarks(entities, center.x, center.y, range),
          blinkTime: 0,
        };
        entities.sounds.push('radarPing');
      },
    };
  });

  return { loop, boat, setDirection, setBoosting, startRadar, repair };
}
