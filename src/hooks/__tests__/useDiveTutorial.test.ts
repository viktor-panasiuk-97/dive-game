import { DIVE_STEPS } from '@/constants/diveSteps';
// The mocks make it a plain function, so it is called without rendering
import { useDiveTutorial as readTutorial } from '@/hooks/useDiveTutorial';

let mockIndex: number | null | undefined;
let mockEffect: () => void | (() => void);

jest.mock('react', () => ({
  useState: (initial: () => number | null) => {
    if (mockIndex === undefined) mockIndex = initial();

    const set = (next: number | null | ((current: number | null) => number | null)) => {
      mockIndex = typeof next === 'function' ? next(mockIndex ?? null) : next;
    };

    return [mockIndex, set];
  },
  useEffect: (effect: () => void | (() => void)) => {
    mockEffect = effect;
  },
}));

const createLoop = (levelId: string) => {
  const listeners: (() => void)[] = [];
  const entities = { levelId, submarine: { x: 0, y: 0 }, radar: null };

  return {
    loop: {
      entities,
      subscribe: (listener: () => void) => {
        listeners.push(listener);
        return () => {};
      },
    } as unknown as Parameters<typeof readTutorial>[0],
    entities,
    frame: () => listeners.forEach((listener) => listener()),
  };
};

describe('useDiveTutorial', () => {
  beforeEach(() => {
    mockIndex = undefined;
  });

  it('has no steps in other levels', () => {
    const { loop } = createLoop('level_1');

    expect(readTutorial(loop)).toMatchObject({ step: null, target: null, isTask: false });
  });

  it('starts with a card that next closes', () => {
    const { loop } = createLoop('intro');
    const tutorial = readTutorial(loop);
    expect(tutorial).toMatchObject({ step: DIVE_STEPS[0], isTask: false, isLast: false });

    tutorial.next();

    expect(readTutorial(loop)).toMatchObject({ isTask: true, target: 'pad' });
  });

  it('moves on once the task is done, measured from the start of the step', () => {
    const { loop, entities, frame } = createLoop('intro');
    readTutorial(loop).next();
    entities.submarine.x = 5000;
    readTutorial(loop);
    mockEffect();

    frame();
    expect(readTutorial(loop).step?.id).toBe('move');

    entities.submarine.x += 500;
    frame();
    expect(readTutorial(loop).step?.id).toBe('speed');
  });

  it('can be skipped', () => {
    const { loop } = createLoop('intro');

    readTutorial(loop).skip();

    expect(readTutorial(loop)).toMatchObject({ step: null, isLast: false });
  });

  it('marks the last step', () => {
    const { loop } = createLoop('intro');
    mockIndex = DIVE_STEPS.length - 1;

    expect(readTutorial(loop).isLast).toBe(true);
  });
});
