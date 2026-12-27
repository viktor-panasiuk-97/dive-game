import type { GameLoop } from '@engine/loop/createGameLoop';

import { getBoatLoad } from '@/utils/getBoatLoad';
import { getDepth } from '@/utils/getDepth';
import { getPercent } from '@/utils/getPercent';
import { getTrunkLoad } from '@/utils/getTrunkLoad';
import { isGameOver } from '@/utils/isGameOver';
import { type GameEntities, MODULE_HEALTH_CAPACITY } from './entities';
import { canRepair } from './repairModule';

export const selectGasolinePercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(entities.gasoline, entities.capacity.gasoline);
export const selectAirPercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(entities.air, entities.capacity.air);
export const selectHealthPercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(entities.health, entities.capacity.health);
export const selectBurrPercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(entities.burrHealth, MODULE_HEALTH_CAPACITY);
/** In steps of 5%, so the icon isn't redrawn on every frame. */
export const selectBurrHeat = ({ entities }: GameLoop<GameEntities>) =>
  Math.floor(entities.burrHeat * 20) / 20;
export const selectBurrOverheated = ({ entities }: GameLoop<GameEntities>) =>
  entities.burrHeat === 1 && !isGameOver(entities);
export const selectRadarPercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(entities.radarHealth, MODULE_HEALTH_CAPACITY);
export const selectRadarWorn = ({ entities }: GameLoop<GameEntities>) => entities.radarHealth <= 0;
export const selectCanRepairBurr = ({ entities }: GameLoop<GameEntities>) =>
  canRepair(entities, 'burrRepairBox');
export const selectCanRepairRadar = ({ entities }: GameLoop<GameEntities>) =>
  canRepair(entities, 'radarRepairBox');
export const selectOverloaded = ({ entities }: GameLoop<GameEntities>) => entities.overloaded;
export const selectLosingAirFast = ({ entities }: GameLoop<GameEntities>) =>
  entities.overloaded && entities.air > 0 && !isGameOver(entities);
export const selectDepth = ({ entities }: GameLoop<GameEntities>) => getDepth(entities);
export const selectTrunkPercent = ({ entities }: GameLoop<GameEntities>) =>
  getPercent(getTrunkLoad(entities.trunk), entities.capacity.trunk);
export const selectBoatGasolinePercent = ({ entities: { boat } }: GameLoop<GameEntities>) =>
  getPercent(boat.gasoline, boat.config.gasolineCapacity);
export const selectBoatAirPercent = ({ entities: { boat } }: GameLoop<GameEntities>) =>
  getPercent(boat.air, boat.config.airCapacity);
export const selectBoatTrunkPercent = ({ entities: { boat } }: GameLoop<GameEntities>) =>
  getPercent(getBoatLoad(boat), boat.config.trunkCapacity);
/** At the station with nothing more to unload: the trunk is empty or the hold is full. */
export const selectCanLeave = ({ entities: { station, trunk, boat } }: GameLoop<GameEntities>) =>
  station && (getTrunkLoad(trunk) <= 0 || getBoatLoad(boat) >= boat.config.trunkCapacity);
