import type { GridIndex } from '@engine/collections/gridIndex';
import type { LoopEntities } from '@engine/loop/types';

import type { Direction } from '@/components/DirectionPad';
import type { BoatConfig } from '@/constants/boats';
import { LEVELS, type LevelId } from '@/constants/levels';
import type { Submarine } from '@/constants/submarines';
import type { FishKind } from '@/constants/fish';
import { extractFish } from '@/utils/extractFish';
import { type CharsInView, createCharsInView } from './charsInView';
import { createFishGrid } from './fishGrid';
import { createHeapGrid } from './heapGrid';
import type { GroundType } from '@/utils/getGroundType';
import { mapResources, type Resource } from '@/constants/resources';
import type { ShopItem } from '@/constants/shopItems';
import type { getSubmarineModules } from '@/utils/getSubmarineModules';

export const CELL_SIZE = 180; // world px
export const SUBMARINE_SIZE = 190; // world px
export const GASOLINE_CAPACITY = 1000; // L
export const GASOLINE_CAN_AMOUNT = 80; // L
export const AIR_CAPACITY = 1000; // kg
export const MODULE_HEALTH_CAPACITY = 100;
export const STATION_MODULE_HEALTH = 10; // health points
export const DAMAGE_IMMUNITY_DURATION = 1000; // ms
export const FADE_DURATION = 250; // ms
export const HEAP_SIZE = { width: 140, height: 105 }; // world px

export type LevelSound = 'groundBreak' | 'pickup' | 'mineExplosion' | 'radarPing';

export type GameEntities = LoopEntities & {
  levelId: LevelId;
  /** Offset (world px) the camera was shaken by on the last frame. */
  cameraShake: { x: number; y: number };
  /** Level rows from top to bottom, one `LEVEL_CHARS` char per cell. */
  map: string[];
  /** Map chars in or next to the view, so the objects without any are skipped. */
  charsInView: CharsInView;
  /** Index of the `map` row with the water surface. */
  surfaceRow: number;
  /** Ground type per cell as its `LEVEL_CHARS` char, rows like `map`. Never changes during a dive. */
  ground: readonly string[];
  /** Bottom left corners (world px) of changed cells that aren't redrawn yet. */
  dugCells: { x: number; y: number }[];
  /** Explosions of the broken ground, the dug out resources and the mines that are still playing, with their time so far (ms). */
  explosions: {
    column: number;
    level: number;
    kind: Resource | 'mine' | 'ground';
    elapsed: number;
  }[];
  /** Resources blasted out of the ground, sinking or lying until taken. `y` is the bottom (world px). */
  heaps: {
    column: number;
    y: number;
    /** Cell row of `y` in `heapGrid`. */
    row: number;
    resource: Resource;
    amount: number;
    /** Time since it fell out (ms), counted while it fades in. */
    elapsed: number;
  }[];
  /** Heaps just taken in full that are fading out, with the time since (ms). */
  takenHeaps: GameEntities['heaps'];
  /** Cell sprites that are fading in or out, with the time so far (ms). `char` is the one of the sprite. */
  cellFades: {
    char: string;
    column: number;
    level: number;
    isAppearing: boolean;
    elapsed: number;
  }[];
  /** Finished fades of the sprites that appeared and aren't in their tile layer yet. */
  shownSprites: GameEntities['cellFades'];
  /** `heaps` by cell. */
  heapGrid: GridIndex<GameEntities['heaps'][number]>;
  /** True while no heap can move: none sank on the last check and no cell or heap changed since. */
  heapsSettled: boolean;
  /** Fish swimming back and forth between two columns. `x` is the center (world px). */
  fish: {
    kind: FishKind;
    x: number;
    level: number;
    size: number;
    speed: number; // world px / ms
    from: number;
    to: number;
    side: 1 | -1;
    /** Cell in `fishGrid`; `row` is `level`. */
    column: number;
    row: number;
  }[];
  /** `fish` by cell, so only the ones near the view are read each frame. */
  fishGrid: GridIndex<GameEntities['fish'][number]>;
  /** Mines the submarine came near, with the time since (ms). */
  armedMines: { column: number; level: number; elapsed: number }[];
  /** Hidden rocks the drill has left, with the time since (ms). */
  rockReveals: { column: number; level: number; elapsed: number }[];
  /** Credits from the opened chests that aren't added to the profile yet. */
  foundCredits: number;
  /** Credits from all the chests opened during the dive. */
  chestIncome: number;
  /** Running radar scan: the wave's center, radius and the radius it grows to (world px), the cells it found and the time they blinked (ms). */
  radar: {
    x: number;
    y: number;
    radius: number;
    range: number;
    marks: { column: number; level: number }[];
    blinkTime: number;
  } | null;
  /** True while any mine is armed. */
  danger: boolean;
  /** Sounds the systems asked for that aren't played yet. */
  sounds: LevelSound[];
  submarine: {
    id: Submarine;
    /** Bottom left corner of the box in world px. */
    x: number;
    y: number;
    /** World px / ms, y up. */
    velocity: { x: number; y: number };
    /** Last horizontal heading: 1 right, -1 left. */
    side: 1 | -1;
    /** Swim speed multiplier, 1 being the normal one. */
    engine: number;
    /** 1 while the nose points up, -1 down, 0 level. */
    pitch: 1 | 0 | -1;
    /** Drilling speed, 100 being the normal one. */
    drillSpeed: number;
    /** The harder the ground is compared to it, the faster the burr heats. */
    burrHardness: number;
    /** The burr doesn't heat up in this ground and softer ones. */
    coolGround: GroundType | null;
    maxDepth: number; // m
    radarRange: number; // m
    radarWear: number; // health points per scan
    /** Set while the pad points into ground or between two drilled cells; the drill spins only then. */
    drilling: boolean;
    /** Swims faster and burns more gasoline while true. */
    boosting: boolean;
    /** Cell being drilled, the way to it and for how long (ms). Steering is off while set. */
    drillTarget: {
      column: number;
      level: number;
      heading: { x: number; y: number };
      elapsed: number;
    } | null;
    /** Way of the cell just broken, until the next one is reached or the pad turns away. */
    chainHeading: { x: number; y: number } | null;
    /** Drawn offset from the position (world px, y up): how deep the drill is in the ground. */
    sink: { x: number; y: number };
    /** Position it glides to on one axis to line up with the drilled cell. */
    alignTo: { axis: 'x' | 'y'; position: number } | null;
  };
  /** Most the submarine can hold of each, with its upgrades. */
  capacity: {
    gasoline: number; // L
    air: number; // kg
    health: number; // points
    trunk: number; // kg
  };
  /** Left in the tank (L). */
  gasoline: number;
  /** Left in the air tank (kg). The submarine loses health while it's empty. */
  air: number;
  /** True while the submarine is deeper than `submarine.maxDepth`. It uses air faster and loses health then. */
  overloaded: boolean;
  /** Points left of `capacity.health`. The game is over at 0. */
  health: number;
  /** Points left of `MODULE_HEALTH_CAPACITY`. The burr can't drill at 0. */
  burrHealth: number;
  /** 0 cold, 1 overheated: the burr wears out faster while it drills like that. */
  burrHeat: number;
  /** True from full heat until the burr is cold again; it cools slower meanwhile. */
  burrWasOverheated: boolean;
  /** Points left of `MODULE_HEALTH_CAPACITY`. A pulse takes up to `submarine.radarWear` of them. */
  radarHealth: number;
  /** Time the submarine stays immortal after a hit (ms). */
  immunityTime: number;
  /** Time spent without air or overloaded since the last health loss (ms). */
  suffocationTime: number;
  /** Health losses from the lack of air or the overload so far. */
  suffocationCount: number;
  /** Kg of each resource carried, `capacity.trunk` in total at most. */
  trunk: Record<Resource, number>;
  /** Time left to show that the trunk had no room (ms). */
  trunkFullTime: number;
  /** Portions just released at the station, with the time since (ms). Replaced, not mutated, when one is added or dropped. */
  unloads: { id: number; resource: Resource; amount: number; elapsed: number }[];
  /** Resources taken into the trunk and credits found in chests whose popups are due, shown one by one, with the time on screen (ms). Replaced, not mutated, when one is added or dropped. */
  pickups: { id: number; resource: Resource | 'credits'; amount: number; elapsed: number }[];
  /** Takes so far, the source of their ids. */
  pickupCount: number;
  /** Time until the next portion can be released (ms). */
  unloadCooldown: number;
  /** Portions released so far, the source of their ids. */
  unloadCount: number;
  /** Supplies the submarine refills from and the hold it unloads into. */
  boat: {
    config: BoatConfig;
    gasoline: number; // L
    air: number; // kg
    /** Kg of each resource delivered, `config.trunkCapacity` with the items' weight in total at most. */
    trunk: Record<Resource, number>;
    /** Items loaded in the garage and not used up yet. Replaced, not mutated. */
    items: Partial<Record<ShopItem, number>>;
  };
  /** True while the submarine is at the station under the barge. */
  station: boolean;
  /** Where the direction pad points. */
  direction: Direction;
};

/** Entities at the start of a level. */
export function createGameEntities(
  levelId: LevelId,
  map: readonly string[],
  ground: readonly string[],
  boatConfig: BoatConfig,
  submarine: Submarine,
  modules: ReturnType<typeof getSubmarineModules>,
  items: Partial<Record<ShopItem, number>>,
): GameEntities {
  const level = extractFish(map, Math.random);
  const fish: GameEntities['fish'] = level.fish.map(
    ({ kind, column, level: fishLevel, size, speed, from, to }) => ({
      kind,
      x: (column + 0.5) * CELL_SIZE,
      level: fishLevel,
      size,
      speed,
      from: (from + 0.5) * CELL_SIZE,
      to: (to + 0.5) * CELL_SIZE,
      side: Math.random() < 0.5 ? -1 : 1,
      column,
      row: fishLevel,
    }),
  );

  return {
    levelId,
    camera: { x: 0, y: 0, scale: 1 },
    cameraShake: { x: 0, y: 0 },
    map: level.map,
    charsInView: createCharsInView(),
    surfaceRow: LEVELS[levelId].surfaceRow,
    ground,
    dugCells: [],
    explosions: [],
    heaps: [],
    takenHeaps: [],
    cellFades: [],
    shownSprites: [],
    heapGrid: createHeapGrid([]),
    heapsSettled: false,
    fish,
    fishGrid: createFishGrid(fish),
    armedMines: [],
    rockReveals: [],
    foundCredits: 0,
    chestIncome: 0,
    radar: null,
    danger: false,
    sounds: [],
    submarine: {
      id: submarine,
      x: (map[0].length * CELL_SIZE - SUBMARINE_SIZE) / 2,
      y: (map.length - 8) * CELL_SIZE,
      velocity: { x: 0, y: 0 },
      side: 1,
      engine: modules.engine,
      pitch: 0,
      drillSpeed: modules.drill,
      burrHardness: modules.burr,
      coolGround: modules.coolGround,
      maxDepth: modules.maxDepth,
      radarRange: modules.radar,
      radarWear: modules.radarWear,
      drilling: false,
      boosting: false,
      drillTarget: null,
      chainHeading: null,
      sink: { x: 0, y: 0 },
      alignTo: null,
    },
    capacity: {
      gasoline: modules.gasoline,
      air: modules.air,
      health: modules.body,
      trunk: modules.trunk,
    },
    gasoline: modules.gasoline,
    air: modules.air,
    overloaded: false,
    health: modules.body,
    burrHealth: MODULE_HEALTH_CAPACITY,
    burrHeat: 0,
    burrWasOverheated: false,
    radarHealth: MODULE_HEALTH_CAPACITY,
    immunityTime: 0,
    suffocationTime: 0,
    suffocationCount: 0,
    trunk: mapResources(() => 0),
    trunkFullTime: 0,
    unloads: [],
    pickups: [],
    pickupCount: 0,
    unloadCooldown: 0,
    unloadCount: 0,
    boat: {
      config: boatConfig,
      gasoline: boatConfig.gasolineCapacity,
      air: boatConfig.airCapacity,
      trunk: mapResources(() => 0),
      items,
    },
    station: false,
    direction: { x: 0, y: 0 },
  };
}
