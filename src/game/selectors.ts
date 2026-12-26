import type { GameLoop } from '@engine/loop/createGameLoop';

import {
  AIR_CAPACITY,
  GASOLINE_CAPACITY,
  type GameEntities,
  TRUNK_CAPACITY,
} from '@/game/entities';
import { getPercent } from '@/utils/getPercent';
import { getTrunkLoad } from '@/utils/getTrunkLoad';

export const selectGasolinePercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(entities.gasoline, GASOLINE_CAPACITY);
export const selectAirPercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(entities.air, AIR_CAPACITY);
export const selectTrunkPercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(getTrunkLoad(entities.trunk), TRUNK_CAPACITY);
export const selectBoatGasolinePercent = ({ entities: { boat } }: GameLoop<GameEntities>) =>
  getPercent(boat.gasoline, boat.config.gasolineCapacity);
export const selectBoatAirPercent = ({ entities: { boat } }: GameLoop<GameEntities>) =>
  getPercent(boat.air, boat.config.airCapacity);
export const selectBoatTrunkPercent = ({ entities: { boat } }: GameLoop<GameEntities>) =>
  getPercent(getTrunkLoad(boat.trunk), boat.config.trunkCapacity);
