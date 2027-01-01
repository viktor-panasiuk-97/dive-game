import { useCallback, useEffect, useRef } from 'react';
import { AppState } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { Boat } from '@/constants/boats';
import { INTRO_LEVEL } from '@/constants/levels';
import { FREE_CONDITION } from '@/constants/repair';
import type { GameEntities } from '@/game/entities';
import { createSnapshot } from '@/game/snapshot';
import { useInventoryStore, useSaveStore } from '@/store';
import { isGameOver } from '@/utils/isGameOver';

/**
 * Saves the dive at its start, so its price isn't lost, when the submarine enters the station, the
 * app goes to the background, on a restart and when the level closes. An ended dive drops its save.
 * The introduction dive leaves the saved dive and the inventory alone.
 */
export function useGameSave(loop: GameLoop<GameEntities>, boat: Boat) {
  const endedRef = useRef(false);
  // So closing the level doesn't overwrite a repair paid for a restart.
  const savedHealthRef = useRef<number>(undefined);

  const save = useCallback(() => {
    if (loop.entities.levelId === INTRO_LEVEL) return;

    const { snapshots, setSnapshot, clearSnapshot } = useSaveStore.getState();
    const { boatItems, setBoatItems, setCondition } = useInventoryStore.getState();
    const { health, modules, submarine, boat: diveBoat } = loop.entities;
    const { items } = diveBoat;

    if (savedHealthRef.current !== health) {
      savedHealthRef.current = health;
      setCondition(submarine.id, Math.max(FREE_CONDITION, health / modules.body));
    }

    if (boatItems[boat] !== items) setBoatItems(boat, items);

    if (!endedRef.current && !isGameOver(loop.entities)) {
      setSnapshot('regular', createSnapshot(loop.entities, boat));
    } else if (snapshots.regular) {
      clearSnapshot('regular');
    }
  }, [loop, boat]);

  useEffect(() => {
    if (!useSaveStore.getState().snapshots.regular) save();
  }, [save]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'background') save();
    });

    return () => {
      subscription.remove();
      save();
    };
  }, [save]);

  useEffect(() => {
    let wasAtStation = loop.entities.station;

    return loop.subscribe(() => {
      const { station } = loop.entities;

      if (station && !wasAtStation) save();

      wasAtStation = station;
    });
  }, [loop, save]);

  /** Marks the dive as over for good; it's dropped when the level closes. */
  const endSave = () => {
    endedRef.current = true;
  };

  return { save, endSave };
}
