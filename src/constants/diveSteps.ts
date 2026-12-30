import { CELL_SIZE, type GameEntities, MODULE_HEALTH_CAPACITY } from '@/game/entities';
import type { Point } from '@/game/entityTypes';
import { getTrunkLoad } from '@/utils/getTrunkLoad';
import { hasCargoToUnload } from '@/utils/hasCargoToUnload';

const MOVE_DISTANCE = CELL_SIZE; // world px
const COAL_GOAL = 100; // kg

/** Parts of the HUD the introduction dive points at. */
export type DiveTarget =
  | 'pad'
  | 'speed'
  | 'radar'
  | 'depth'
  | 'health'
  | 'modules'
  | 'gasoline'
  | 'air'
  | 'capacity'
  | 'boatGauges'
  | 'leave';

/** The dive as it was when the step began. */
export type DiveStepStart = Point & { radar: GameEntities['radar'] };

type DiveStepConfig = {
  id: string;
  target?: DiveTarget;
  /** A task: the dive goes on until it's true. Without it the dive pauses until the card is closed. */
  isDone?: (entities: GameEntities, start: DiveStepStart) => boolean;
  /** Changes the dive as the step begins, so its task can be done. */
  mutatePrepare?: (entities: GameEntities) => void;
};

/** The introduction dive in the order it goes, the last step ending with the leave button. */
export const DIVE_STEPS = [
  { id: 'welcome' },
  {
    id: 'move',
    target: 'pad',
    isDone: ({ submarine }, start) =>
      Math.hypot(submarine.x - start.x, submarine.y - start.y) >= MOVE_DISTANCE,
  },
  { id: 'speed', target: 'speed' },
  { id: 'depth', target: 'depth' },
  { id: 'gasoline', target: 'gasoline' },
  { id: 'air', target: 'air' },
  { id: 'health', target: 'health' },
  { id: 'modules', target: 'modules' },
  {
    id: 'drill',
    target: 'pad',
    isDone: ({ trunk, boat }) => trunk.coal + boat.trunk.coal >= COAL_GOAL,
  },
  { id: 'capacity', target: 'capacity' },
  {
    id: 'radar',
    target: 'radar',
    // Pings made before the step may have worn the radar out.
    mutatePrepare: (entities) => {
      entities.radarHealth = MODULE_HEALTH_CAPACITY;
    },
    isDone: ({ radar }, start) => radar !== null && radar !== start.radar,
  },
  {
    id: 'unload',
    isDone: (entities) =>
      entities.station && !hasCargoToUnload(entities) && getTrunkLoad(entities.boat.trunk) > 0,
  },
  { id: 'boat', target: 'boatGauges' },
  { id: 'leave', target: 'leave', isDone: () => false },
] as const satisfies readonly DiveStepConfig[];
