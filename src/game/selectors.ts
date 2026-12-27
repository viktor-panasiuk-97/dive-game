import type { GameLoop } from '@engine/loop/createGameLoop';

import { getDepth } from '@/utils/getDepth';
import { getPercent } from '@/utils/getPercent';
import { getTrunkLoad } from '@/utils/getTrunkLoad';
import { isGameOver } from '@/utils/isGameOver';
import {
  AIR_CAPACITY,
  GASOLINE_CAPACITY,
  type GameEntities,
  HEALTH_CAPACITY,
  MODULE_HEALTH_CAPACITY,
  RADAR_PULSE_WEAR,
  TRUNK_CAPACITY,
} from './entities';

export const selectGasolinePercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(entities.gasoline, GASOLINE_CAPACITY);
export const selectAirPercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(entities.air, AIR_CAPACITY);
export const selectHealthPercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(entities.health, HEALTH_CAPACITY);
export const selectBurrPercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(entities.burrHealth, MODULE_HEALTH_CAPACITY);
/** In steps of 5%, so the icon isn't redrawn on every frame. */
export const selectBurrHeat = ({ entities }: GameLoop<GameEntities>) =>
  Math.floor(entities.burrHeat * 20) / 20;
export const selectBurrOverheated = ({ entities }: GameLoop<GameEntities>) =>
  entities.burrHeat === 1 && !isGameOver(entities);
export const selectRadarPercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(entities.radarHealth, MODULE_HEALTH_CAPACITY);
export const selectRadarWorn = ({ entities }: GameLoop<GameEntities>) =>
  entities.radarHealth < RADAR_PULSE_WEAR;
export const selectOverloaded = ({ entities }: GameLoop<GameEntities>) => entities.overloaded;
export const selectLosingAirFast = ({ entities }: GameLoop<GameEntities>) =>
  entities.overloaded && entities.air > 0 && !isGameOver(entities);
export const selectDepth = ({ entities }: GameLoop<GameEntities>) => getDepth(entities);
export const selectTrunkPercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(getTrunkLoad(entities.trunk), TRUNK_CAPACITY);
export const selectBoatGasolinePercent = ({ entities: { boat } }: GameLoop<GameEntities>) =>
  getPercent(boat.gasoline, boat.config.gasolineCapacity);
export const selectBoatAirPercent = ({ entities: { boat } }: GameLoop<GameEntities>) =>
  getPercent(boat.air, boat.config.airCapacity);
export const selectBoatTrunkPercent = ({ entities: { boat } }: GameLoop<GameEntities>) =>
  getPercent(getTrunkLoad(boat.trunk), boat.config.trunkCapacity);
/** At the station with nothing more to unload: the trunk is empty or the hold is full. */
export const selectCanLeave = ({ entities: { station, trunk, boat } }: GameLoop<GameEntities>) =>
  station && (getTrunkLoad(trunk) <= 0 || getTrunkLoad(boat.trunk) >= boat.config.trunkCapacity);
