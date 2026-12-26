import { router } from 'expo-router';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';

import { mapResources, RESOURCES } from '@/constants/resources';
import type { GameEntities } from '@/game/entities';
import { selectCanLeave } from '@/game/selectors';
import { takeCargo } from '@/game/takeCargo';
import { useProfileStore } from '@/store';
import { getCargoValue } from '@/utils/getCargoValue';

const RESOURCE_PRICES = mapResources((resource) => RESOURCES[resource].price);

export function useLeaveDive(loop: GameLoop<GameEntities>) {
  const canLeave = useLoopValue(loop, selectCanLeave);
  const addCredits = useProfileStore((state) => state.addCredits);

  const leave = () => {
    addCredits(getCargoValue(takeCargo(loop.entities), RESOURCE_PRICES));
    router.dismissTo('/play');
  };

  return { canLeave, leave };
}
