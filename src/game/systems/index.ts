import type { GameSystem } from '@engine/loop/types';

import type { GameEntities } from '@/game/entities';
import { CameraHandler } from './camera';
import { SubmarineHandler } from './submarine';

export const SYSTEMS: GameSystem<GameEntities>[] = [SubmarineHandler, CameraHandler];
