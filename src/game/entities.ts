import type { GridIndex } from '@engine/collections/gridIndex';
import type { LoopEntities } from '@engine/loop/types';

import type { Direction } from '@/components/DirectionPad';
import type { BoatConfig } from '@/constants/boats';
import { LEVELS, type LevelId } from '@/constants/levels';
import type { Submarine } from '@/constants/submarines';
import { extractFish } from '@/utils/extractFish';
import { type Cloud, getClouds } from '@/utils/getClouds';
import { type CharsInView, createCharsInView } from './charsInView';
import type {
  CellFade,
  Cell,
  Explosion,
  Fish,
  Heap,
  OilDrop,
  OilSpill,
  Pitch,
  Point,
  Popup,
  Side,
  TimedCell,
} from './entityTypes';
import { createFish, createFishGrid } from './fishGrid';
import { createHeapGrid } from './heapGrid';
import { LEVEL_CHARS } from './chars';
import { mapResources, type Resource } from '@/constants/resources';
import type { ShopItem } from '@/constants/shopItems';
import type { getSubmarineModules } from '@/utils/getSubmarineModules';

export const CELL_SIZE = 180; // world px
export const SUBMARINE_SIZE = 190; // world px
export const MODULE_HEALTH_CAPACITY = 100;
export const SHIELD_CAPACITY = 100; // health points
export const DAMAGE_IMMUNITY_DURATION = 1000; // ms
export const FADE_DURATION = 250; // ms
export const DYNAMITE_FUSE_DURATION = 3000; // ms
export const HEAP_SIZE = { width: 140, height: 105 }; // world px
export const OIL_FLOW_DURATION = 120; // ms per cell
export const OIL_DROP_INTERVAL = 250; // ms
const START_ROW = 8; // map rows above the submarine's bottom at the start

export type LevelSound =
  'groundBreak' | 'pickup' | 'mineExplosion' | 'radarPing' | 'oilSpill' | 'airRelease';

export type GameEntities = LoopEntities & {
  levelId: LevelId;
  /** Offset (world px) the camera was shaken by on the last frame. */
  cameraShake: Point;
  /** Level rows from top to bottom, one `LEVEL_CHARS` char per cell. */
  map: string[];
  /** Map chars in or next to the view, so the objects without any are skipped. */
  charsInView: CharsInView;
  /** Index of the `map` row with the water surface. */
  surfaceRow: number;
  /** Ground type per cell as its `LEVEL_CHARS` char, rows like `map`. Never changes during a dive. */
  ground: readonly string[];
  /** Bottom left corners (world px) of changed cells that aren't redrawn yet. */
  dugCells: Point[];
  /** Explosions of the broken ground, the dug out resources and the mines that are still playing, with their time so far (ms). */
  explosions: Explosion[];
  /** Resources blasted out of the ground, sinking or lying until taken. */
  heaps: Heap[];
  /** Heaps just taken in full that are fading out, with the time since (ms). */
  takenHeaps: Heap[];
  /** Broken oil sources that still have drops to let out. */
  oilSpills: OilSpill[];
  oilDrops: OilDrop[];
  /** Bottom left corners (world px) of the cells the oil took that aren't redrawn yet. */
  oilChanges: Point[];
  /** Cell sprites that are fading in or out, with the time so far (ms). */
  cellFades: CellFade[];
  /** Finished fades of the sprites that appeared and aren't in their tile layer yet. */
  shownSprites: CellFade[];
  /** `heaps` by cell. */
  heapGrid: GridIndex<Heap>;
  /** True while no heap can move: none sank on the last check and no cell or heap changed since. */
  heapsSettled: boolean;
  /** Clouds of small fish with their random sizes. Never change during a dive. */
  fishClouds: Cloud[];
  /** Like `fishClouds`, of medusas. */
  medusaClouds: Cloud[];
  fish: Fish[];
  /** `fish` by cell, so only the ones near the view are read each frame. */
  fishGrid: GridIndex<Fish>;
  /** Mines the submarine came near, with the time since (ms). */
  armedMines: TimedCell[];
  /** Placed dynamite charges, with the time since (ms). */
  dynamites: TimedCell[];
  /** Hidden rocks the drill has left, with the time since (ms). */
  rockReveals: TimedCell[];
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
    marks: Cell[];
    blinkTime: number;
  } | null;
  /** Sounds the systems asked for that aren't played yet. */
  sounds: LevelSound[];
  submarine: {
    id: Submarine;
    /** Bottom left corner of the box in world px. */
    x: number;
    y: number;
    /** World px / ms, y up. */
    velocity: Point;
    /** Last horizontal heading. */
    side: Side;
    pitch: Pitch;
    /** Set while the pad points into ground or between two drilled cells; the drill spins only then. */
    drilling: boolean;
    /** Swims faster and burns more gasoline while true. */
    boosting: boolean;
    /** Cell being drilled, the way to it and for how long (ms). Steering is off while set. */
    drillTarget: (TimedCell & { heading: Point }) | null;
    /** Way of the cell just broken, until the next one is reached or the pad turns away. */
    chainHeading: Point | null;
    /** Drawn offset from the position (world px, y up): how deep the drill is in the ground. */
    sink: Point;
    /** Position it glides to on one axis to line up with the drilled cell. */
    alignTo: { axis: 'x' | 'y'; position: number } | null;
    /** Last position with no room to turn the nose to `pitch`, which is null once the map changes. */
    noTurnRoom: { x: number; y: number; pitch: Pitch | null };
  };
  /**
   * Values of the submarine's modules with its upgrades: `gasoline` (L), `air` (kg), `trunk` (kg) and
   * `body` (health points) are the most it can hold, `engine` multiplies the speed, `drill` is 100 at
   * the normal speed, `burr` is a ground hardness, `radar` and `maxDepth` are in m.
   */
  modules: ReturnType<typeof getSubmarineModules>;
  /** Left in the tank (L). */
  gasoline: number;
  /** Left in the air tank (kg). The submarine loses health while it's empty. */
  air: number;
  /** Time the released air still pushes the submarine up (ms). */
  airBlowTime: number;
  /** Time without gasoline since it ran out or the released air stopped pushing (ms). */
  emptyTankTime: number;
  /** Time spent on the bottom without gasoline (ms). */
  strandedTime: number;
  /** True once the sunk submarine has blown up; it isn't drawn then. */
  wrecked: boolean;
  /** True while the submarine is deeper than `modules.maxDepth`. It uses air faster and loses health then. */
  overloaded: boolean;
  /** Points left of `modules.body`. The game is over at 0. */
  health: number;
  /** Damage the shield can still take instead of the hull. */
  shield: number;
  /** Points left of `MODULE_HEALTH_CAPACITY`. The burr can't drill at 0. */
  burrHealth: number;
  /** 0 cold, 1 overheated: the burr wears out faster while it drills like that. */
  burrHeat: number;
  /** True from full heat until the burr is cold again; it cools slower meanwhile. */
  burrWasOverheated: boolean;
  /** Points left of `MODULE_HEALTH_CAPACITY`. A pulse takes up to `modules.radarWear` of them. */
  radarHealth: number;
  /** Time the submarine stays immortal after a hit (ms). */
  immunityTime: number;
  /** Time spent without air or overloaded since the last health loss (ms). */
  suffocationTime: number;
  /** Health losses from the lack of air, the overload or the oil so far. */
  suffocationCount: number;
  /** Time spent in oil since the last health loss (ms). */
  oilTime: number;
  /** Kg of each resource carried, `modules.trunk` in total at most. */
  trunk: Record<Resource, number>;
  /** Time left to show that the trunk had no room (ms). */
  trunkFullTime: number;
  /** Portions just released at the station, with the time since (ms). Replaced, not mutated, when one is added or dropped. */
  unloads: Popup<Resource>[];
  /** Resources taken into the trunk and credits found in chests whose popups are due, shown one by one, with the time on screen (ms). Replaced, not mutated, when one is added or dropped. */
  pickups: Popup<Resource | 'credits'>[];
  /** `pickups` and `unloads` so far, the source of their ids. */
  popupCount: number;
  /** Time until the next portion can be released (ms). */
  unloadCooldown: number;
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

type GameEntitiesOptions = {
  levelId: LevelId;
  map: readonly string[];
  ground: readonly string[];
  boatConfig: BoatConfig;
  submarine: Submarine;
  modules: GameEntities['modules'];
  items: GameEntities['boat']['items'];
  /** Hull share the submarine starts with. */
  condition?: number;
};

/** Entities at the start of a level. */
export function createGameEntities({
  levelId,
  map,
  ground,
  boatConfig,
  submarine,
  modules,
  items,
  condition = 1,
}: GameEntitiesOptions): GameEntities {
  const level = extractFish(map, Math.random);
  const fish = level.fish.map(createFish);

  return {
    levelId,
    camera: { x: 0, y: 0, scale: 1 },
    cameraShake: { x: 0, y: 0 },
    map: level.map.map((row) =>
      row
        .replaceAll(LEVEL_CHARS.fishCloud, LEVEL_CHARS.water)
        .replaceAll(LEVEL_CHARS.medusaCloud, LEVEL_CHARS.water),
    ),
    charsInView: createCharsInView(),
    surfaceRow: LEVELS[levelId].surfaceRow,
    ground,
    dugCells: [],
    explosions: [],
    heaps: [],
    takenHeaps: [],
    oilSpills: [],
    oilDrops: [],
    oilChanges: [],
    cellFades: [],
    shownSprites: [],
    heapGrid: createHeapGrid([]),
    heapsSettled: false,
    fishClouds: getClouds(LEVELS[levelId].map, LEVEL_CHARS.fishCloud, Math.random),
    medusaClouds: getClouds(LEVELS[levelId].map, LEVEL_CHARS.medusaCloud, Math.random),
    fish,
    fishGrid: createFishGrid(fish),
    armedMines: [],
    dynamites: [],
    rockReveals: [],
    foundCredits: 0,
    chestIncome: 0,
    radar: null,
    sounds: [],
    submarine: {
      id: submarine,
      x: (map[0].length * CELL_SIZE - SUBMARINE_SIZE) / 2,
      y: (map.length - START_ROW) * CELL_SIZE,
      velocity: { x: 0, y: 0 },
      side: 1,
      pitch: 0,
      drilling: false,
      boosting: false,
      drillTarget: null,
      chainHeading: null,
      sink: { x: 0, y: 0 },
      alignTo: null,
      noTurnRoom: { x: 0, y: 0, pitch: null },
    },
    modules,
    gasoline: modules.gasoline,
    air: modules.air,
    airBlowTime: 0,
    emptyTankTime: 0,
    strandedTime: 0,
    wrecked: false,
    overloaded: false,
    health: Math.round(modules.body * condition),
    shield: SHIELD_CAPACITY,
    burrHealth: MODULE_HEALTH_CAPACITY,
    burrHeat: 0,
    burrWasOverheated: false,
    radarHealth: MODULE_HEALTH_CAPACITY,
    immunityTime: 0,
    suffocationTime: 0,
    suffocationCount: 0,
    oilTime: 0,
    trunk: mapResources(() => 0),
    trunkFullTime: 0,
    unloads: [],
    pickups: [],
    popupCount: 0,
    unloadCooldown: 0,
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
