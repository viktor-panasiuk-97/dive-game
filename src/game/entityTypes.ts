import type { FishKind } from '@/constants/fish';
import type { Resource } from '@/constants/resources';

export type Point = { x: number; y: number };

/** 1 right, -1 left. */
export type Side = 1 | -1;

/** 1 while the nose points up, -1 down, 0 level. */
export type Pitch = 1 | 0 | -1;

/** A map cell; `level` counts from the bottom. */
export type Cell = { column: number; level: number };

/** A cell with the time since something started there (ms). */
export type TimedCell = Cell & { elapsed: number };

export type Explosion = TimedCell & { kind: Resource | 'mine' | 'ground' };

/** A cell sprite fading in or out. `char` is the one of the sprite. */
export type CellFade = TimedCell & { char: string; isAppearing: boolean };

/** Resource blasted out of the ground. */
export type Heap = {
  column: number;
  /** Its bottom (world px). */
  y: number;
  /** Cell row of `y` in `heapGrid`. */
  row: number;
  resource: Resource;
  amount: number;
  /** Time since it fell out (ms), counted while it fades in, then since it was taken. */
  elapsed: number;
};

/** Fish swimming back and forth between two points. */
export type Fish = {
  kind: FishKind;
  /** Its center (world px). */
  x: number;
  size: number;
  speed: number; // world px / ms
  from: number; // world px
  to: number; // world px
  side: Side;
  /** Cell of the center in `fishGrid`; `row` counts from the bottom. */
  column: number;
  row: number;
};

/** Amount shown over the submarine or the station, with the time on screen (ms). */
export type Popup<Kind> = { id: number; resource: Kind; amount: number; elapsed: number };
