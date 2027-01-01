import { getTooltipPosition } from '@/utils/getTooltipPosition';

const window = { width: 800, height: 400, scale: 1 };
const anchor = (x: number, y: number) => ({ x, y, width: 20, height: 20 });

describe('getTooltipPosition', () => {
  it('goes under an anchor in the upper half, centered on it', () => {
    expect(getTooltipPosition(anchor(390, 100), window, 200)).toEqual({ left: 300, top: 126 });
  });

  it('goes over an anchor in the lower half', () => {
    expect(getTooltipPosition(anchor(390, 300), window, 200)).toEqual({ left: 300, bottom: 106 });
  });

  it.each([
    ['left', 0, 8],
    ['right', 780, 592],
  ])('stays inside the %s side', (_, x, left) => {
    expect(getTooltipPosition(anchor(x, 100), window, 200).left).toBe(left);
  });

  it('turns window px into virtual UI px', () => {
    const scaled = { ...window, scale: 2 };

    expect(getTooltipPosition(anchor(780, 200), scaled, 200)).toEqual({ left: 295, top: 116 });
  });
});
