import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { AirHandler } from './air';
import { BoomHandler } from './boom';
import { CameraHandler } from './camera';
import { DangerHandler } from './danger';
import { DrillHandler } from './drill';
import { GasolineHandler } from './gasoline';
import { MineHandler } from './mine';
import { StationHandler } from './station';
import { SubmarineHandler } from './submarine';

export const SYSTEMS: GameSystem<GameEntities>[] = [
  SubmarineHandler,
  MineHandler,
  DangerHandler,
  DrillHandler,
  BoomHandler,
  StationHandler,
  GasolineHandler,
  AirHandler,
  CameraHandler,
];
