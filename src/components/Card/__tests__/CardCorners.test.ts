import type { ReactElement } from 'react';
import { Animated } from 'react-native';

// The mocks make it a plain function, so it is called without rendering
import { CardCorners as renderCorners } from '@/components/Card/CardCorners';

type Line = {
  style: [object, object, { width: string }, { transform: { translateX: number }[] }];
};
type Overlay = {
  onLayout: (event: { nativeEvent: { layout: { width: number } } }) => void;
  pointerEvents: string;
  children: ReactElement<Line>[][];
};

let mockCardWidth = 0;
let mockCleanup: (() => void) | undefined;
const mockLoop = { start: jest.fn(), stop: jest.fn() };

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: (initial: unknown) =>
    typeof initial === 'function'
      ? [initial()]
      : [mockCardWidth, (width: number) => (mockCardWidth = width)],
  useEffect: (effect: () => () => void) => {
    mockCleanup = effect();
  },
}));
jest.mock('react-native', () => ({
  View: 'View',
  StyleSheet: { create: (styles: object) => styles, absoluteFill: {} },
  Animated: {
    View: 'AnimatedView',
    Value: class {},
    timing: jest.fn(),
    sequence: jest.fn(),
    loop: () => mockLoop,
    // The progress is taken as finished, so the result is the full shift
    multiply: (_progress: unknown, distance: number) => distance,
  },
}));

const render = () => (renderCorners() as ReactElement<Overlay>).props;
const layout = (width: number) => render().onLayout({ nativeEvent: { layout: { width } } });
const lines = () => render().children.flat();
const shifts = () => lines().map(({ props }) => props.style[3].transform[0].translateX);

describe('CardCorners', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockCardWidth = 0;
  });

  it('draws a short and a long line in two corners, sized by the card width', () => {
    expect(lines().map(({ props }) => props.style[2].width)).toEqual([
      '5.25%',
      '7.875%',
      '5.25%',
      '7.875%',
    ]);
  });

  it('shifts the corners apart by 0.5% of the card width', () => {
    layout(400);
    expect(shifts()).toEqual([-2, -2, 2, 2]);

    layout(200);
    expect(shifts()).toEqual([-1, -1, 1, 1]);
  });

  it('lets touches through', () => {
    expect(render().pointerEvents).toBe('none');
  });

  it('runs the animation until unmounted', () => {
    render();
    expect(mockLoop.start).toHaveBeenCalled();
    expect(Animated.timing).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ useNativeDriver: true }),
    );
    expect(mockLoop.stop).not.toHaveBeenCalled();

    mockCleanup?.();
    expect(mockLoop.stop).toHaveBeenCalled();
  });
});
