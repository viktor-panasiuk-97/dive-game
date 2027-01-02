import type { Boat } from '@/constants/boats';
import type { LevelId } from '@/constants/levels';
import type { Submarine } from '@/constants/submarines';
import { FADE_DURATION, type GameEntities, SHIELD_CAPACITY } from './entities';
import type { Fish, Heap, OilDrop, OilSpill, Point, Side, TimedCell } from './entityTypes';
import { createFishGrid } from './fishGrid';
import { createHeapGrid } from './heapGrid';

/** Values saved and restored as they are. */
const PLAIN_KEYS = [
  'burrHealth',
  'burrHeat',
  'burrWasOverheated',
  'radarHealth',
  'chestIncome',
] as const satisfies (keyof GameEntities)[];

type PlainValues = Pick<GameEntities, (typeof PLAIN_KEYS)[number]>;

const pickPlainValues = (source: PlainValues) =>
  Object.fromEntries(PLAIN_KEYS.map((key) => [key, source[key]])) as PlainValues;

/** An unfinished dive: what changes during it. Upgrades and boat items are read from the inventory. */
export type GameSnapshot = PlainValues & {
  levelId: LevelId;
  boat: Boat;
  submarine: Submarine;
  position: Point;
  side: Side;
  map: string[];
  /** Ground type of every cell as its `LEVEL_CHARS` char. */
  ground: string[];
  fish: Fish[];
  heaps: Heap[];
  oilSpills: OilSpill[];
  oilDrops: OilDrop[];
  armedMines: TimedCell[];
  dynamites: TimedCell[];
  gasoline: number; // L
  air: number; // kg
  airBlowTime: number; // ms
  strandedTime: number; // ms
  health: number;
  shield: number;
  trunk: GameEntities['trunk'];
  boatGasoline: number; // L
  boatAir: number; // kg
  boatTrunk: GameEntities['boat']['trunk'];
};

const copyEach = <T extends object>(list: T[]) => list.map((entry) => ({ ...entry }));

export function createSnapshot(entities: GameEntities, boatId: Boat): GameSnapshot {
  const { submarine, boat } = entities;

  return {
    ...pickPlainValues(entities),
    levelId: entities.levelId,
    boat: boatId,
    submarine: submarine.id,
    position: { x: submarine.x, y: submarine.y },
    side: submarine.side,
    map: [...entities.map],
    ground: [...entities.ground],
    fish: copyEach(entities.fish),
    heaps: copyEach(entities.heaps),
    oilSpills: copyEach(entities.oilSpills),
    oilDrops: copyEach(entities.oilDrops),
    armedMines: copyEach(entities.armedMines),
    dynamites: copyEach(entities.dynamites),
    gasoline: entities.gasoline,
    air: entities.air,
    airBlowTime: entities.airBlowTime,
    strandedTime: entities.strandedTime,
    health: entities.health,
    shield: entities.shield,
    trunk: { ...entities.trunk },
    boatGasoline: boat.gasoline,
    boatAir: boat.air,
    boatTrunk: { ...boat.trunk },
  };
}

/** Puts the saved dive into entities created from the snapshot's map, boat and submarine. */
export function mutateResumeSnapshot(entities: GameEntities, snapshot: GameSnapshot) {
  const { submarine, boat, modules } = entities;

  Object.assign(entities, pickPlainValues(snapshot));
  Object.assign(submarine, snapshot.position, { side: snapshot.side });
  entities.fish = copyEach(snapshot.fish);
  entities.fishGrid = createFishGrid(entities.fish);
  entities.heaps = snapshot.heaps.map((heap) => ({ ...heap, elapsed: FADE_DURATION }));
  entities.heapGrid = createHeapGrid(entities.heaps);
  entities.oilSpills = copyEach(snapshot.oilSpills ?? []);
  entities.oilDrops = copyEach(snapshot.oilDrops ?? []);
  entities.armedMines = copyEach(snapshot.armedMines);
  entities.dynamites = copyEach(snapshot.dynamites ?? []);
  entities.gasoline = Math.min(modules.gasoline, snapshot.gasoline);
  entities.air = Math.min(modules.air, snapshot.air);
  entities.airBlowTime = snapshot.airBlowTime ?? 0;
  entities.strandedTime = snapshot.strandedTime ?? 0;
  entities.health = Math.min(modules.body, snapshot.health);
  entities.shield = snapshot.shield ?? SHIELD_CAPACITY;
  entities.trunk = { ...snapshot.trunk };
  boat.gasoline = Math.min(boat.config.gasolineCapacity, snapshot.boatGasoline);
  boat.air = Math.min(boat.config.airCapacity, snapshot.boatAir);
  boat.trunk = { ...snapshot.boatTrunk };
}
