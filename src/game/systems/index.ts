import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { AirHandler } from './air';
import { CameraHandler } from './camera';
import { DrillHandler } from './drill';
import { GasolineHandler } from './gasoline';
import { SubmarineHandler } from './submarine';

export const SYSTEMS: GameSystem<GameEntities>[] = [
  SubmarineHandler,
  DrillHandler,
  GasolineHandler,
  AirHandler,
  CameraHandler,
];
