import type { SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';

import { createGroundLayer, GROUND_SHEETS } from '@/game/draw/ground';
import { CELL_SIZE, type GameEntities } from '@/game/entities';

type Rect = { x: number; y: number; width: number; height: number };
type Block = { tiles: Rect[]; shade: Rect };

const mockBlocks: Block[] = [];

jest.mock('@shopify/react-native-skia', () => {
  const createCanvas = () => {
    const block = { tiles: [] as Rect[], shade: { x: 0, y: 0, width: 0, height: 0 } };
    mockBlocks.push(block);

    return {
      saveLayer: jest.fn(),
      restore: jest.fn(),
      drawRect: (rect: Rect) => {
        block.shade = rect;
      },
      drawAtlas: (
        _image: unknown,
        sources: { width: number; height: number }[],
        transforms: { scos: number; tx: number; ty: number }[],
      ) => {
        transforms.forEach(({ scos, tx, ty }, index) => {
          const { width, height } = sources[index];
          block.tiles.push({ x: tx, y: ty, width: width * scos, height: height * scos });
        });
      },
    };
  };

  return {
    BlendMode: {},
    FilterMode: {},
    MipmapMode: {},
    TileMode: {},
    Skia: {
      Color: jest.fn(),
      XYWHRect: (x: number, y: number, width: number, height: number) => ({ x, y, width, height }),
      Paint: () => ({
        setAntiAlias: jest.fn(),
        setBlendMode: jest.fn(),
        setShader: jest.fn(),
        dispose: jest.fn(),
      }),
      Shader: { MakeLinearGradient: () => ({ dispose: jest.fn() }) },
      PictureRecorder: () => ({
        beginRecording: createCanvas,
        finishRecordingAsPicture: () => ({ dispose: jest.fn() }),
        dispose: jest.fn(),
      }),
    },
  };
});

const COLUMNS = 10; // more than one block
const MAP = ['#'.repeat(COLUMNS), '#'.repeat(COLUMNS)];

function recordGround() {
  const image = { width: () => 800, height: () => 800 };
  const resources = {
    images: new Map(GROUND_SHEETS.map(({ source }) => [source, { image }])),
    paint: {},
  } as unknown as WorldDrawerResources;
  const entities = { map: MAP, ground: MAP, surfaceRow: 0 } as unknown as GameEntities;
  const view = { left: 0, right: COLUMNS * CELL_SIZE, bottom: 1, top: CELL_SIZE };

  createGroundLayer(resources).draw(
    { drawPicture: jest.fn() } as unknown as SkCanvas,
    view,
    entities,
  );

  return mockBlocks.filter(({ tiles }) => tiles.length > 0);
}

describe('createGroundLayer', () => {
  beforeEach(() => {
    mockBlocks.length = 0;
  });

  it('shades every tile to its edges, so no bright line shows where blocks meet', () => {
    const blocks = recordGround();

    expect(blocks.length).toBeGreaterThan(1);
    blocks.forEach(({ tiles, shade }) => {
      tiles.forEach((tile) => {
        expect(tile.x).toBeGreaterThanOrEqual(shade.x);
        expect(tile.y).toBeGreaterThanOrEqual(shade.y);
        expect(tile.x + tile.width).toBeLessThanOrEqual(shade.x + shade.width);
        expect(tile.y + tile.height).toBeLessThanOrEqual(shade.y + shade.height);
      });
    });
  });
});
