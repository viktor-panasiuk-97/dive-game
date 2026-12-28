import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { AirHandler } from './handlers/air';
import { BurrHeatHandler } from './handlers/burrHeat';
import { ExplosionHandler } from './handlers/explosion';
import { CameraHandler } from './handlers/camera';
import { DamageHandler } from './handlers/damage';
import { DangerHandler } from './handlers/danger';
import { DrillHandler } from './handlers/drill';
import { FishHandler } from './handlers/fish';
import { GasolineHandler } from './handlers/gasoline';
import { HeapHandler } from './handlers/heap';
import { MineHandler } from './handlers/mine';
import { PickupHandler } from './handlers/pickups';
import { RadarHandler } from './handlers/radar';
import { StationHandler } from './handlers/station';
import { SubmarineHandler } from './handlers/submarine';
import { SuffocationHandler } from './handlers/suffocation';
import { UnloadHandler } from './handlers/unload';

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
