import { FilterMode, type SkCanvas, type SkImage, type SkPaint } from '@shopify/react-native-skia';

import { createAtlasBatch, getFrameRect } from '@/game/draw/atlasBatch';

jest.mock('@shopify/react-native-skia', () => ({
  BlendMode: { SrcOver: 'srcOver' },
  FilterMode: { Nearest: 'nearest', Linear: 'linear' },
  MipmapMode: { None: 'none' },
  Skia: {
    XYWHRect: (x: number, y: number, width: number, height: number) => ({ x, y, width, height }),
  },
}));

const createImage = (width: number, height: number) =>
  ({ width: () => width, height: () => height }) as unknown as SkImage;

describe('getFrameRect', () => {
  it('stays half a pixel inside the frame, away from its neighbors', () => {
    // Frame 5 of a 4 × 4 sheet: second column of the second row
    expect(getFrameRect(createImage(800, 800), 5, 4, 4)).toEqual({
      x: 200.5,
      y: 200.5,
      width: 199,
      height: 199,
    });
  });

  it('creates the rect of a frame once per image', () => {
    const image = createImage(200, 200);

    expect(getFrameRect(image)).toBe(getFrameRect(image));
    expect(getFrameRect(createImage(200, 200))).not.toBe(getFrameRect(image));
  });
});

describe('createAtlasBatch', () => {
  it('draws the queued frames at the asked size with linear filtering', () => {
    const drawAtlas = jest.fn((...args: unknown[]) => {
      const [, sources, transforms] = args as [unknown, { width: number }[], { scos: number }[]];

      expect(sources[0].width * transforms[0].scos).toBeCloseTo(180);
    });
    const image = createImage(200, 200);
    const batch = createAtlasBatch();

    batch.add(getFrameRect(image), 0, 0, 180);
    batch.draw({ drawAtlas } as unknown as SkCanvas, image, {} as SkPaint);

    expect(drawAtlas).toHaveBeenCalledTimes(1);
    expect(drawAtlas.mock.calls[0][6]).toMatchObject({ filter: FilterMode.Linear });
  });
});
