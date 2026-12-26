/** The only list of level map chars (name → letter). */
export const LEVEL_CHARS = {
  /** Nothing in the cell. */
  empty: '.',
  /** Water tile. */
  water: '~',
  /** Ground tile. */
  ground: '#',
} as const;
