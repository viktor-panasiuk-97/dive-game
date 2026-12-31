import type { GameSystem, SystemSlots } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { AirHandler } from './handlers/air';
import { AirBlowHandler } from './handlers/airBlow';
import { BurrHeatHandler } from './handlers/burrHeat';
import { ExplosionHandler } from './handlers/explosion';
import { CameraHandler } from './handlers/camera';
import { DamageHandler } from './handlers/damage';
import { DrillHandler } from './handlers/drill';
import { DynamiteHandler } from './handlers/dynamite';
import { FadeHandler } from './handlers/fade';
import { FishHandler } from './handlers/fish';
import { GasolineHandler } from './handlers/gasoline';
import { OilHandler } from './handlers/oil';
import { OilDamageHandler } from './handlers/oilDamage';
import { PickupHandler } from './handlers/pickups';
import { RadarHandler } from './handlers/radar';
import { StaticItemsHandler } from './handlers/staticItems';
import { StationHandler } from './handlers/station';
import { SubmarineHandler } from './handlers/submarine';
import { UnloadHandler } from './handlers/unload';
import { WreckHandler } from './handlers/wreck';

export const SYSTEMS: GameSystem<GameEntities>[] = [
  DamageHandler,
  AirBlowHandler,
  SubmarineHandler,
  StaticItemsHandler,
  DynamiteHandler,
  PickupHandler,
  DrillHandler,
  BurrHeatHandler,
  OilHandler,
  OilDamageHandler,
  FishHandler,
  RadarHandler,
  FadeHandler,
  ExplosionHandler,
  StationHandler,
  UnloadHandler,
  GasolineHandler,
  AirHandler,
  WreckHandler,
  CameraHandler,
];

/** Run every second frame at high frame rates. */
export const SYSTEM_SLOTS: SystemSlots<GameEntities> = new Map([[StaticItemsHandler, 0]]);

/** Names in the profiler panel: a release build drops the function names. */
export const SYSTEM_NAMES = new Map<GameSystem<GameEntities>, string>([
  [DamageHandler, 'Damage'],
  [AirBlowHandler, 'AirBlow'],
  [SubmarineHandler, 'Submarine'],
  [StaticItemsHandler, 'StaticItems'],
  [DynamiteHandler, 'Dynamite'],
  [PickupHandler, 'Pickup'],
  [DrillHandler, 'Drill'],
  [BurrHeatHandler, 'BurrHeat'],
  [OilHandler, 'Oil'],
  [OilDamageHandler, 'OilDamage'],
  [FishHandler, 'Fish'],
  [RadarHandler, 'Radar'],
  [FadeHandler, 'Fade'],
  [ExplosionHandler, 'Explosion'],
  [StationHandler, 'Station'],
  [UnloadHandler, 'Unload'],
  [GasolineHandler, 'Gasoline'],
  [AirHandler, 'Air'],
  [WreckHandler, 'Wreck'],
  [CameraHandler, 'Camera'],
]);

/** What still runs after the game is over: the lit dynamite, the explosions, the fades, the radar wave and the hit fade play out. */
export const GAME_OVER_SYSTEMS: GameSystem<GameEntities>[] = [
  DamageHandler,
  RadarHandler,
  FadeHandler,
  DynamiteHandler,
  ExplosionHandler,
];
