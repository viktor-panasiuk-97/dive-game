import type { LevelId } from '@/constants/levels';
// The mocks make it a plain function, so it is called without rendering
import { useDiveLevel as readLevel } from '@/hooks/useDiveLevel';

jest.mock('react', () => ({
  useState: (initial: unknown) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useRef: (current: unknown) => ({ current }),
}));
jest.mock('@/store', () => ({
  useSaveStore: { getState: () => ({ snapshots: { regular: { levelId: 'level_3' } } }) },
  useProfileStore: () => () => true,
}));

const getLevel = (chosen?: LevelId) => readLevel(chosen).levelId;

describe('useDiveLevel', () => {
  it('opens the introduction dive over a saved one', () => {
    expect(getLevel('intro')).toBe('intro');
  });

  it('resumes the saved dive otherwise', () => {
    expect(getLevel()).toBe('level_3');
    expect(getLevel('level_1')).toBe('level_3');
  });
});
