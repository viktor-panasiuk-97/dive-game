import { mapResources } from '@/constants/resources';
// The mocks make it a plain function, so it is called without rendering
import { useLeaveDive as readLeave } from '@/hooks/useLeaveDive';

const mockProfile = { addCredits: jest.fn() };
const mockIncome = { setIncome: jest.fn() };
const mockSettings = { introDiveRewarded: false, markIntroDiveRewarded: jest.fn() };

jest.mock('react', () => ({ useState: (initial: () => unknown) => [initial()] }));
jest.mock('expo-router', () => ({ router: { dismissTo: jest.fn() } }));
jest.mock('@/game/takeCargo', () => ({ takeCargo: () => ({ coal: 100 }) }));
jest.mock('@/store', () => ({
  useProfileStore: (selector: (state: typeof mockProfile) => unknown) => selector(mockProfile),
  useDiveIncomeStore: (selector: (state: typeof mockIncome) => unknown) => selector(mockIncome),
  useSettingsStore: Object.assign(
    (selector: (state: typeof mockSettings) => unknown) => selector(mockSettings),
    { getState: () => mockSettings },
  ),
}));

const leaveDive = (levelId: string, isIntroDone: boolean) => {
  const loop = {
    entities: { levelId, chestIncome: 0, boat: { trunk: mapResources(() => 0) } },
  } as unknown as Parameters<typeof readLeave>[0];
  const result = readLeave(loop, jest.fn(), isIntroDone);

  result.leave();

  return result;
};

describe('useLeaveDive', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockSettings.introDiveRewarded = false;
  });

  it('pays for a regular dive', () => {
    expect(leaveDive('level_1', false).isPaid).toBe(true);
    expect(mockProfile.addCredits).toHaveBeenCalledWith(100);
    expect(mockSettings.markIntroDiveRewarded).not.toHaveBeenCalled();
  });

  it('pays once for the finished introduction dive', () => {
    expect(leaveDive('intro', true).isPaid).toBe(true);
    expect(mockProfile.addCredits).toHaveBeenCalledWith(100);
    expect(mockSettings.markIntroDiveRewarded).toHaveBeenCalled();
  });

  it.each([
    ['unfinished', false, false],
    ['already paid', true, true],
  ])('pays nothing for an %s introduction dive', (_name, isIntroDone, wasRewarded) => {
    mockSettings.introDiveRewarded = wasRewarded;

    expect(leaveDive('intro', isIntroDone).isPaid).toBe(false);
    expect(mockProfile.addCredits).not.toHaveBeenCalled();
    expect(mockIncome.setIncome).not.toHaveBeenCalled();
    expect(mockSettings.markIntroDiveRewarded).not.toHaveBeenCalled();
  });
});
