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
  /** Ground with a resource hidden inside, chars from `assets/resources.json`. */
  ...mapResources((resource) => RESOURCES[resource].char),
  /** Water with a mine floating in it. */
  mine: 'M',
  /** Ground with a mine hidden inside. */
  groundMine: 'm',
  /** Water with a plant on the ground below; its type and size come from the cell. */
  plant: '*',
} as const;
