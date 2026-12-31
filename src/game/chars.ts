import { FISH } from '@/constants/fish';
import { mapResources, RESOURCES } from '@/constants/resources';

/** The only list of level map chars (name → letter). */
export const LEVEL_CHARS = {
  /** Nothing in the cell. */
  empty: '.',
  /** Water tile. */
  water: '~',
  /** Ground tile. */
  ground: '#',
  /** Sand tile. */
  sand: 'A',
  /** Clay tile. */
  clay: 'L',
  /** Stone tile. */
  stone: 'R',
  /** Basalt tile. */
  basalt: 'K',
  /** Gravel tile. */
  gravel: 'V',
  /** Ground with a hidden rock that can't be drilled or blown up. */
  rock: 'Z',
  /** Rock that shows: from the start, or once the drill has hit it. */
  shownRock: 'W',
  /** Ground with a hidden chest of credits. */
  chest: 'H',
  /** Chest the drill has started on, so it shows. */
  shownChest: 'J',
  /** Ground with a resource hidden inside, chars from `assets/resources.json`. */
  ...mapResources((resource) => RESOURCES[resource].char),
  /** Ground with a gasoline can in it. */
  gasoline: 'F',
  /** Ground with an oil source hidden inside. */
  oilSource: '@',
  /** Water taken by spilled oil. */
  oil: '%',
  /** Water with a fish starting its patrol there, chars from `FISH`. */
  mackerel: FISH.mackerel.char,
  pufferfish: FISH.pufferfish.char,
  manta: FISH.manta.char,
  anglerfish: FISH.anglerfish.char,
  swordfish: FISH.swordfish.char,
  shark: FISH.shark.char,
  /** Water with the middle of a cloud of small fish, only scenery. */
  fishCloud: '&',
  /** Water with the middle of a cloud of small medusas, only scenery. */
  medusaCloud: '$',
  /** Water with a mine floating in it. */
  mine: 'M',
  /** Ground with a mine hidden inside. */
  groundMine: 'm',
  /** Water with a plant on the ground below; its type and size come from the cell. */
  plant: '*',
  /**
   * Water with the left half of a coral or a rock on the ground below; its type and size come from
   * the cell.
   */
  decor: '^',
  /** Water with the right half of the decor of the cell to the left. */
  decorRight: '>',
} as const;
