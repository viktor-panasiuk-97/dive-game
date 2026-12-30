import { router } from 'expo-router';

// The mocks make it a plain function, so it is called without rendering
import { useLevelEntry as readEntry } from '@/hooks/useLevelEntry';

const mockSaves = {
  snapshots: { regular: { boatTrunk: { coal: 100 } } },
  clearSnapshot: jest.fn(),
};
const mockProfile = { credits: 0, addCredits: jest.fn() };

jest.mock('react', () => ({ useRef: (current: unknown) => ({ current }) }));
jest.mock('expo-router', () => ({ router: { replace: jest.fn() } }));
jest.mock('@/store', () => ({
  useSaveStore: (selector: (state: typeof mockSaves) => unknown) => selector(mockSaves),
  useProfileStore: (selector: (state: typeof mockProfile) => unknown) => selector(mockProfile),
}));

describe('useLevelEntry', () => {
  beforeEach(() => jest.clearAllMocks());

  it('keeps the saved dive when entering the introduction dive', () => {
    readEntry().enter('intro');

    expect(mockSaves.clearSnapshot).not.toHaveBeenCalled();
    expect(mockProfile.addCredits).not.toHaveBeenCalled();
    expect(router.replace).toHaveBeenCalledWith({ pathname: '/game', params: { level: 'intro' } });
  });

  it('sells the saved dive when entering another level', () => {
    readEntry().enter('level_1');

    expect(mockProfile.addCredits).toHaveBeenCalledWith(100);
    expect(mockSaves.clearSnapshot).toHaveBeenCalledWith('regular');
  });
});
