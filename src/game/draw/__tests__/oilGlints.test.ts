import { type SkCanvas, Skia, type SkPaint } from '@shopify/react-native-skia';

import { createOilGlints } from '@/game/draw/oilGlints';
import { CELL_SIZE } from '@/game/entities';

jest.mock('@shopify/react-native-skia', () => {
  const image = { dispose: jest.fn() };

  return {
    BlendMode: {},
    BlurStyle: {},
    FilterMode: {},
    MipmapMode: {},
    PaintStyle: {},
    StrokeCap: {},
    Skia: {
      Color: jest.fn(),
      XYWHRect: (x: number, y: number, width: number, height: number) => ({ x, y, width, height }),
      MaskFilter: { MakeBlur: jest.fn() },
      Paint: () => ({
        setColor: jest.fn(),
        setStyle: jest.fn(),
        setStrokeWidth: jest.fn(),
        setStrokeCap: jest.fn(),
        setAntiAlias: jest.fn(),
        setMaskFilter: jest.fn(),
        dispose: jest.fn(),
      }),
      Path: { MakeFromSVGString: () => ({ dispose: jest.fn() }) },
      Surface: {
        Make: jest.fn(() => ({
          getCanvas: () => ({ translate: jest.fn(), scale: jest.fn(), drawPath: jest.fn() }),
          flush: jest.fn(),
          makeImageSnapshot: () => image,
          dispose: jest.fn(),
        })),
      },
    },
  };
});

type Glint = { left: number; top: number; right: number; bottom: number; opacity: number };

const MAX_OPACITY = 0.22;
// Two rows of three cells, the top row first
const MAP = ['.%.', '%.%'];
const WHOLE_MAP = { left: 0, right: 3 * CELL_SIZE, bottom: 0, top: 2 * CELL_SIZE };

/** The glints of each `drawAtlas` call, copied since the batch reuses its arrays. */
function drawGlints(map: readonly string[], view = WHOLE_MAP, now = 0) {
  const calls: Glint[][] = [];
  const canvas = {
    drawAtlas: (
      _image: unknown,
      sources: { width: number; height: number }[],
      transforms: { scos: number; tx: number; ty: number }[],
      _paint: unknown,
      _blendMode: unknown,
      colors: Float32Array[],
    ) => {
      calls.push(
        transforms.map(({ scos, tx, ty }, index) => ({
          left: tx,
          top: ty,
          right: tx + sources[index].width * scos,
          bottom: ty + sources[index].height * scos,
          opacity: colors[index][3],
        })),
      );
    },
  };

  createOilGlints().draw(canvas as unknown as SkCanvas, view, map, now, {} as SkPaint);

  return calls;
}

/** Whether the glint is within the cell, in canvas coordinates (y goes up as negative). */
const isInCell = (glint: Glint, column: number, level: number) =>
  glint.left >= column * CELL_SIZE &&
  glint.right <= (column + 1) * CELL_SIZE &&
  glint.top >= -(level + 1) * CELL_SIZE &&
  glint.bottom <= -level * CELL_SIZE;

describe('createOilGlints', () => {
  it('draws a glint for every oil cell with a single call', () => {
    const calls = drawGlints(MAP);

    expect(calls).toHaveLength(1);
    expect(calls[0]).toHaveLength(3);
  });

  it('draws nothing without oil', () => {
    expect(drawGlints(['...', '#.#'])).toHaveLength(0);
  });

  it('skips the oil cells out of view', () => {
    const [glints] = drawGlints(MAP, { left: 0, right: CELL_SIZE, bottom: 0, top: CELL_SIZE });

    expect(glints).toHaveLength(1);
    expect(isInCell(glints[0], 0, 0)).toBe(true);
  });

  it('accepts a view reaching past the map', () => {
    const view = {
      left: -CELL_SIZE,
      right: 10 * CELL_SIZE,
      bottom: -CELL_SIZE,
      top: 10 * CELL_SIZE,
    };

    expect(drawGlints(MAP, view)[0]).toHaveLength(3);
  });

  it('keeps each glint within its cell and opacity limit all through its cycle', () => {
    // The order they are drawn in: by level from the bottom, then by column
    const cells = [
      [0, 0],
      [2, 0],
      [1, 1],
    ];

    for (let now = 0; now < 4000; now += 50) {
      const [glints] = drawGlints(MAP, WHOLE_MAP, now);

      glints.forEach((glint, index) => {
        const [column, level] = cells[index];

        expect(isInCell(glint, column, level)).toBe(true);
        expect(glint.opacity).toBeGreaterThanOrEqual(0);
        expect(glint.opacity).toBeLessThanOrEqual(MAX_OPACITY + 1e-6);
      });
    }
  });

  it('animates the glints over time', () => {
    expect(drawGlints(MAP, WHOLE_MAP, 500)).not.toEqual(drawGlints(MAP, WHOLE_MAP, 0));
  });

  it('draws nothing when the streak image cannot be made', () => {
    jest.mocked(Skia.Surface.Make).mockReturnValueOnce(null);

    expect(drawGlints(MAP)).toHaveLength(0);
  });

  it('frees the streak image on dispose', () => {
    const image = Skia.Surface.Make(1, 1)!.makeImageSnapshot();

    createOilGlints().dispose();

    expect(image.dispose).toHaveBeenCalled();
  });
});
