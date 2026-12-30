import type { GameSystem, SystemSlots } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { AirHandler } from './handlers/air';
import { BurrHeatHandler } from './handlers/burrHeat';
import { ExplosionHandler } from './handlers/explosion';
import { CameraHandler } from './handlers/camera';
import { DamageHandler } from './handlers/damage';
import { DrillHandler } from './handlers/drill';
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
import { SuffocationHandler } from './handlers/suffocation';
import { UnloadHandler } from './handlers/unload';

export const SYSTEMS: GameSystem<GameEntities>[] = [
  DamageHandler,
  SubmarineHandler,
  StaticItemsHandler,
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
  SuffocationHandler,
  CameraHandler,
];

/** Run every second frame at high frame rates. */
export const SYSTEM_SLOTS: SystemSlots<GameEntities> = new Map([[StaticItemsHandler, 0]]);

/** Names in the profiler panel: a release build drops the function names. */
export const SYSTEM_NAMES = new Map<GameSystem<GameEntities>, string>([
  [DamageHandler, 'Damage'],
  [SubmarineHandler, 'Submarine'],
  [StaticItemsHandler, 'StaticItems'],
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
  [SuffocationHandler, 'Suffocation'],
  [CameraHandler, 'Camera'],
]);

/** What still runs after the game is over: the explosions, the fades, the radar wave and the hit fade play out. */
export const GAME_OVER_SYSTEMS: GameSystem<GameEntities>[] = [
  DamageHandler,
  RadarHandler,
  FadeHandler,
  ExplosionHandler,
];
