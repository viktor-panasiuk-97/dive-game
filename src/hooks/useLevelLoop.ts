import { useState } from 'react';

import { createGameLoop } from '@engine/loop/createGameLoop';
import { createHandlersProfiler } from '@engine/loop/handlersProfiler';

import type { Direction } from '@/components/DirectionPad';
import { type LevelId, LEVELS } from '@/constants/levels';
import type { ShopItem } from '@/constants/shopItems';
import { canRepair, mutateRepairModule } from '@/game/repairModule';
import { createGameEntities } from '@/game/entities';
import { mutateResumeSnapshot } from '@/game/snapshot';
import { mutateStartRadar } from '@/game/startRadar';
import { SYSTEM_NAMES } from '@/game/systems';
import { useInventoryStore, useSaveStore } from '@/store';
import { createLevelMap } from '@/utils/createLevelMap';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getSubmarineModules } from '@/utils/getSubmarineModules';
import { getGroundRows } from '@/utils/getGroundRows';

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
    const entities = createGameEntities({
      levelId,
      map,
      ground: getGroundRows(terrain),
      boatConfig: getBoatConfig(boatId, boatUpgrades[boatId]),
      submarine: submarineId,
      modules: getSubmarineModules(submarineId, upgrades[submarineId]),
      items: boatItems[boatId] ?? {},
    });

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
      startRadar: () => mutateStartRadar(entities),
    };
  });

  return { loop, boat, setDirection, setBoosting, startRadar, repair };
}
