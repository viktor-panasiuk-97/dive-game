import type { SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';

import { createCellSpriteLayer } from '@/game/draw/cellSprites';
import { DECOR_SPRITE } from '@/game/draw/decor';
import { CELL_SIZE, type GameEntities } from '@/game/entities';

type Rect = { left: number; top: number; width: number };

const mockDrawn: Rect[] = [];

jest.mock('@shopify/react-native-skia', () => ({
  BlendMode: {},
  FilterMode: {},
  MipmapMode: {},
  TileMode: {},
  Skia: {
    Color: jest.fn(),
    XYWHRect: (x: number, y: number, width: number, height: number) => ({ x, y, width, height }),
    PictureRecorder: () => ({
      beginRecording: () => ({
        drawAtlas: (
          _image: unknown,
          sources: { width: number }[],
          transforms: { scos: number; tx: number; ty: number }[],
        ) => {
          transforms.forEach(({ scos, tx, ty }, index) => {
            mockDrawn.push({ left: tx, top: ty, width: sources[index].width * scos });
          });
        },
      }),
      finishRecordingAsPicture: () => ({ dispose: jest.fn() }),
      dispose: jest.fn(),
    }),
  },
}));

const COLUMNS = 10; // more than one block
const BLOCK_COLUMNS = 8;

/** Records the decor layer of a one row map with decor from `column`, seen from `left` on. */
function recordDecor(column: number, left = 0) {
  const row = '~'.repeat(column) + '^>' + '~'.repeat(COLUMNS - column - 2);
  const image = { width: () => 1400, height: () => 400 };
  const resources = {
    images: new Map([[DECOR_SPRITE.sheet.source, { image }]]),
    paint: {},
  } as unknown as WorldDrawerResources;
  const entities = { map: [row], cellFades: [] } as unknown as GameEntities;

  createCellSpriteLayer(resources, DECOR_SPRITE).draw(
    { drawPicture: jest.fn() } as unknown as SkCanvas,
    { left, right: COLUMNS * CELL_SIZE, bottom: 1, top: CELL_SIZE },
    entities,
  );

  return mockDrawn;
}

describe('DECOR_SPRITE', () => {
  beforeEach(() => {
    mockDrawn.length = 0;
  });

  it('has twice the plant sizes, none wider than two cells', () => {
    const sizes = new Set(
      Array.from({ length: 100 }, (_, column) => DECOR_SPRITE.getFrame(column, 0).size),
    );

    expect([...sizes].sort((a, b) => a - b)).toEqual([180, 250, 320]);
    expect(Math.max(...sizes)).toBeLessThanOrEqual(CELL_SIZE * 2);
  });

  it('is drawn once, in the middle of its two cells', () => {
    const drawn = recordDecor(2);

    expect(drawn).toHaveLength(1);
    expect(drawn[0].left + drawn[0].width / 2).toBeCloseTo(3 * CELL_SIZE);
  });

  it('is still drawn when only its right half, in the next block, is in view', () => {
    expect(recordDecor(BLOCK_COLUMNS - 1, BLOCK_COLUMNS * CELL_SIZE)).toHaveLength(1);
  });
});
