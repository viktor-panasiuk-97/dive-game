import { CELL_SIZE } from '@/game/entities';

export const TILES_PER_CELL = 2; // along each side
/** Sizes a cloud picks from, in tiles of the oval it fills. */
const CLOUD_SIZES = [
  { width: 3, height: 2 },
  { width: 6, height: 3 },
  { width: 10, height: 5 },
];

/** Sheet row by the number of cloud tiles around: the more of them, the more animals. */
const ROW_BY_NEIGHBORS = [5, 5, 5, 0, 1, 2, 3, 3, 4];

export type CloudTile = {
  /** Left side from the middle of the cloud, world px. */
  left: number;
  /** Top on the canvas (y down), world px. */
  top: number;
  row: number;
  /** Offset of its tilt from the other tiles, radians. */
  phase: number;
  /** Offset of its swimming from the other tiles, whole frames. */
  frameOffset: number;
};

export type Cloud = {
  /** Middle of the cloud, world px. */
  x: number;
  halfWidth: number; // world px
  /** World px, y up. */
  bottom: number;
  top: number;
  tiles: CloudTile[];
};

/** The tiles of an oval of the size around the middle of the cell. */
function createCloud(
  column: number,
  level: number,
  { width, height }: (typeof CLOUD_SIZES)[number],
): Cloud {
  const firstColumn = column * TILES_PER_CELL + (TILES_PER_CELL - width) / 2;
  const firstLevel = level * TILES_PER_CELL + (TILES_PER_CELL - height) / 2;
  const x = (column + 0.5) * CELL_SIZE;
  // Not a module constant: `entities` imports this file, so `CELL_SIZE` may not be set yet.
  const tileSize = CELL_SIZE / TILES_PER_CELL;
  const isInside = (dx: number, dy: number) =>
    ((dx + 0.5) / (width / 2) - 1) ** 2 + ((dy + 0.5) / (height / 2) - 1) ** 2 <= 1;

  const getTileRow = (dx: number, dy: number) => {
    let count = 0;

    for (let stepY = -1; stepY <= 1; stepY++) {
      for (let stepX = -1; stepX <= 1; stepX++) {
        if ((stepX !== 0 || stepY !== 0) && isInside(dx + stepX, dy + stepY)) count++;
      }
    }

    return ROW_BY_NEIGHBORS[count];
  };

  const tiles: CloudTile[] = [];

  for (let dy = 0; dy < height; dy++) {
    for (let dx = 0; dx < width; dx++) {
      if (!isInside(dx, dy)) continue;

      const tileColumn = firstColumn + dx;
      const tileLevel = firstLevel + dy;

      const phase = dx * 1.7 + dy * 2.9;

      tiles.push({
        left: tileColumn * tileSize - x,
        top: -(tileLevel + 1) * tileSize,
        row: getTileRow(dx, dy),
        phase,
        frameOffset: Math.floor(phase),
      });
    }
  }

  return {
    x,
    halfWidth: (width * tileSize) / 2,
    bottom: firstLevel * tileSize,
    top: (firstLevel + height) * tileSize,
    tiles,
  };
}

/** A cloud of a random size around each `cloudChar` cell of the map. `random` returns 0 to 1. */
export function getClouds(map: readonly string[], cloudChar: string, random: () => number) {
  return map.flatMap((row, rowIndex) =>
    Array.from(row).flatMap((char, column) => {
      if (char !== cloudChar) return [];

      const size = CLOUD_SIZES[Math.floor(random() * CLOUD_SIZES.length)];

      return [createCloud(column, map.length - 1 - rowIndex, size)];
    }),
  );
}
