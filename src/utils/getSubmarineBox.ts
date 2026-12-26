import { SUBMARINE_SIZE } from '@/game/entities';

const LENGTH = 180; // world px
const THICKNESS = 63; // world px
const LONG_INSET = (SUBMARINE_SIZE - LENGTH) / 2; // world px
const SHORT_INSET = (SUBMARINE_SIZE - THICKNESS) / 2; // world px

/** Solid part of the submarine inside its frame box: offset from the bottom left corner and size. */
export function getSubmarineBox(pitch: 1 | 0 | -1) {
  return pitch === 0
    ? { x: LONG_INSET, y: SHORT_INSET, width: LENGTH, height: THICKNESS }
    : { x: SHORT_INSET, y: LONG_INSET, width: THICKNESS, height: LENGTH };
}
