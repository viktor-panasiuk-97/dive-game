import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { AirHandler } from './air';
import { BurrHeatHandler } from './burrHeat';
import { ExplosionHandler } from './explosion';
import { CameraHandler } from './camera';
import { DamageHandler } from './damage';
import { DangerHandler } from './danger';
import { DrillHandler } from './drill';
import { FishHandler } from './fish';
import { GasolineHandler } from './gasoline';
import { HeapHandler } from './heap';
import { MineHandler } from './mine';
import { PickupHandler } from './pickups';
import { RadarHandler } from './radar';
import { StationHandler } from './station';
import { SubmarineHandler } from './submarine';
import { SuffocationHandler } from './suffocation';
import { UnloadHandler } from './unload';

export const SYSTEMS: GameSystem<GameEntities>[] = [
  DamageHandler,
  SubmarineHandler,
  MineHandler,
  DangerHandler,
  PickupHandler,
  DrillHandler,
  BurrHeatHandler,
  HeapHandler,
  FishHandler,
  RadarHandler,
  ExplosionHandler,
  StationHandler,
  UnloadHandler,
  GasolineHandler,
  AirHandler,
  SuffocationHandler,
  CameraHandler,
];

/** What still runs after the game is over: the explosions, the radar wave and the hit fade play out. */
export const GAME_OVER_SYSTEMS: GameSystem<GameEntities>[] = [
  DamageHandler,
  RadarHandler,
  ExplosionHandler,
];
