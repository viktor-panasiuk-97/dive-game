import { useState } from 'react';

import { createGameLoop } from '@engine/loop/createGameLoop';
import { createHandlersProfiler } from '@engine/loop/handlersProfiler';

import type { Direction } from '@/components/DirectionPad';
import { INTRO_LEVEL, type LevelId, LEVELS } from '@/constants/levels';
import type { RepairItem } from '@/constants/shopItems';
import { canRepair, mutateRepairModule } from '@/game/repairModule';
import { createGameEntities } from '@/game/entities';
import { mutatePlaceDynamite } from '@/game/placeDynamite';
import { mutateReleaseAir } from '@/game/releaseAir';
import { mutateResumeSnapshot } from '@/game/snapshot';
import { mutateStartRadar } from '@/game/startRadar';
import { SYSTEM_NAMES } from '@/game/systems';
import { useInventoryStore, useSaveStore } from '@/store';
import { createLevelMap } from '@/utils/createLevelMap';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getSubmarineModules } from '@/utils/getSubmarineModules';
import { getGroundRows } from '@/utils/getGroundRows';
import { placeDecor } from '@/utils/placeDecor';

const PROFILER_ENABLED: boolean = false;

/** The game loop of the saved dive or of a new one in the level, created once per mount, and the control inputs into it. */
export function useLevelLoop(levelId: LevelId) {
  const [{ loop, boat, setDirection, setBoosting, releaseAir, startRadar, placeDynamite, repair }] =
    useState(() => {
      const isIntro = levelId === INTRO_LEVEL;
      const snapshot = isIntro ? undefined : useSaveStore.getState().snapshots.regular;
      const inventory = useInventoryStore.getState();
      const boatId = isIntro ? 'minnow' : (snapshot?.boat ?? inventory.selectedBoat);
      const submarineId = isIntro ? 'shrimp' : (snapshot?.submarine ?? inventory.selectedSubmarine);
      const upgrades = isIntro ? undefined : inventory.upgrades[submarineId];
      const boatUpgrades = isIntro ? undefined : inventory.boatUpgrades[boatId];
      const items = isIntro ? undefined : inventory.boatItems[boatId];
      const createMap = () => {
        if (snapshot) return { map: snapshot.map, terrain: snapshot.ground };

        const level = LEVELS[levelId];

        const created = isIntro
          ? { map: level.map, terrain: level.map }
          : createLevelMap(level, Math.random);

        return { map: placeDecor(created.map, Math.random), terrain: created.terrain };
      };
      const { map, terrain } = createMap();
      const entities = createGameEntities({
        levelId,
        map,
        ground: getGroundRows(terrain),
        boatConfig: getBoatConfig(boatId, boatUpgrades),
        submarine: submarineId,
        modules: getSubmarineModules(submarineId, upgrades),
        items: items ?? {},
        condition: isIntro ? undefined : inventory.conditions[submarineId],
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
        releaseAir: () => mutateReleaseAir(entities),
        repair: (item: RepairItem) => {
          if (!canRepair(entities, item)) return;

          mutateRepairModule(entities, item);
        },
        startRadar: () => mutateStartRadar(entities),
        placeDynamite: () => mutatePlaceDynamite(entities),
      };
    });

  return {
    loop,
    boat,
    setDirection,
    setBoosting,
    releaseAir,
    startRadar,
    placeDynamite,
    repair,
  };
}
