import { SUBMARINE_SIZE } from '@/game/entities';
import type { Pitch } from '@/game/entityTypes';

const LENGTH = 180; // world px
const THICKNESS = 63; // world px
const LONG_INSET = (SUBMARINE_SIZE - LENGTH) / 2; // world px
const SHORT_INSET = (SUBMARINE_SIZE - THICKNESS) / 2; // world px

const LEVEL_BOX = { x: LONG_INSET, y: SHORT_INSET, width: LENGTH, height: THICKNESS };
const PITCHED_BOX = { x: SHORT_INSET, y: LONG_INSET, width: THICKNESS, height: LENGTH };

/** Solid part of the submarine inside its frame box: offset from the bottom left corner and size. */
export function getSubmarineBox(pitch: Pitch): Readonly<typeof LEVEL_BOX> {
  return pitch === 0 ? LEVEL_BOX : PITCHED_BOX;
}
