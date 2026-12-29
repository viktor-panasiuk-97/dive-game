import type { Boat } from '@/constants/boats';
import type { LevelId } from '@/constants/levels';
import type { Submarine } from '@/constants/submarines';
import { LEVEL_CHARS } from './chars';
import { FADE_DURATION, type GameEntities } from './entities';
import { createFishGrid } from './fishGrid';
import { createHeapGrid } from './heapGrid';

/** An unfinished dive: what changes during it. Upgrades and boat items are read from the inventory. */
export type GameSnapshot = {
  levelId: LevelId;
  boat: Boat;
  submarine: Submarine;
  position: { x: number; y: number };
  side: 1 | -1;
  map: string[];
  /** Ground type of every cell as its `LEVEL_CHARS` char, to keep the save small. */
  ground: string[];
  fish: GameEntities['fish'];
  heaps: GameEntities['heaps'];
  armedMines: GameEntities['armedMines'];
  gasoline: number; // L
  air: number; // kg
  health: number;
  burrHealth: number;
  burrHeat: number;
  burrWasOverheated: boolean;
  radarHealth: number;
  trunk: GameEntities['trunk'];
  boatGasoline: number; // L
  boatAir: number; // kg
  boatTrunk: GameEntities['boat']['trunk'];
  chestIncome: number;
};

const copyEach = <T extends object>(list: T[]) => list.map((entry) => ({ ...entry }));

export function createSnapshot(entities: GameEntities, boatId: Boat): GameSnapshot {
  const { submarine, boat } = entities;

  return {
    levelId: entities.levelId,
    boat: boatId,
    submarine: submarine.id,
    position: { x: submarine.x, y: submarine.y },
    side: submarine.side,
    map: [...entities.map],
    ground: entities.groundTypes.map((row) => row.map((type) => LEVEL_CHARS[type]).join('')),
    fish: copyEach(entities.fish),
    heaps: copyEach(entities.heaps),
    armedMines: copyEach(entities.armedMines),
    gasoline: entities.gasoline,
    air: entities.air,
    health: entities.health,
    burrHealth: entities.burrHealth,
    burrHeat: entities.burrHeat,
    burrWasOverheated: entities.burrWasOverheated,
    radarHealth: entities.radarHealth,
    trunk: { ...entities.trunk },
    boatGasoline: boat.gasoline,
    boatAir: boat.air,
    boatTrunk: { ...boat.trunk },
    chestIncome: entities.chestIncome,
  };
}

/** Puts the saved dive into entities created from the snapshot's map, boat and submarine. */
export function mutateResumeSnapshot(entities: GameEntities, snapshot: GameSnapshot) {
  const { submarine, boat, capacity } = entities;

  Object.assign(submarine, snapshot.position, { side: snapshot.side });
  entities.fish = copyEach(snapshot.fish);
  entities.fishGrid = createFishGrid(entities.fish);
  entities.heaps = snapshot.heaps.map((heap) => ({ ...heap, elapsed: FADE_DURATION }));
  entities.heapGrid = createHeapGrid(entities.heaps);
  entities.armedMines = copyEach(snapshot.armedMines);
  entities.gasoline = Math.min(capacity.gasoline, snapshot.gasoline);
  entities.air = Math.min(capacity.air, snapshot.air);
  entities.health = Math.min(capacity.health, snapshot.health);
  entities.burrHealth = snapshot.burrHealth;
  entities.burrHeat = snapshot.burrHeat;
  entities.burrWasOverheated = snapshot.burrWasOverheated;
  entities.radarHealth = snapshot.radarHealth;
  entities.trunk = { ...snapshot.trunk };
  boat.gasoline = Math.min(boat.config.gasolineCapacity, snapshot.boatGasoline);
  boat.air = Math.min(boat.config.airCapacity, snapshot.boatAir);
  boat.trunk = { ...snapshot.boatTrunk };
  entities.chestIncome = snapshot.chestIncome;
}
