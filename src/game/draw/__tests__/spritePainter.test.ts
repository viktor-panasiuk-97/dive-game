import { FilterMode, type SkCanvas } from '@shopify/react-native-skia';

import type { WorldDrawerResources } from '@engine/EngineGameScene/GameRenderer';

import type { FrameSheet } from '@/game/draw/sheet';
import { createSpritePainter } from '@/game/draw/spritePainter';

jest.mock('@shopify/react-native-skia', () => ({
  FilterMode: { Nearest: 'nearest', Linear: 'linear' },
  MipmapMode: { None: 'none' },
}));

const SHEET = { source: 1, cellWidth: 200, cellHeight: 100 } as unknown as FrameSheet;

function createPainter(isDecoded = true) {
  // Decoded at half size
  const images = new Map(
    isDecoded ? [[SHEET.source, { image: {}, scaleX: 0.5, scaleY: 0.5 }]] : [],
  );
  const paint = { setAlphaf: jest.fn() };
  const canvas = { drawImageRectOptions: jest.fn() };
  const draw = createSpritePainter({ images, paint } as unknown as WorldDrawerResources);

  return {
    paint,
    canvas,
    draw: (opacity?: number) =>
      draw(canvas as unknown as SkCanvas, SHEET, 2, 1, 10, 20, 180, 90, opacity),
  };
}

describe('createSpritePainter', () => {
  it('draws the frame of the decoded sheet with linear filtering', () => {
    const { canvas, draw } = createPainter();

    draw();

    const [, source, target, filter] = canvas.drawImageRectOptions.mock.calls[0];
    expect(source).toEqual({ x: 200, y: 50, width: 100, height: 50 });
    expect(target).toEqual({ x: 10, y: 20, width: 180, height: 90 });
    expect(filter).toBe(FilterMode.Linear);
  });

  it('restores the shared paint after a faded sprite', () => {
    const { paint, draw } = createPainter();

    draw(0.4);

    expect(paint.setAlphaf.mock.calls).toEqual([[0.4], [1]]);
  });

  it('draws nothing while the sheet is not decoded', () => {
    const { canvas, draw } = createPainter(false);

    draw();

    expect(canvas.drawImageRectOptions).not.toHaveBeenCalled();
  });
});
