// The mocks make it a plain function, so it is called without rendering
import { useAmountPrompt as readPrompt } from '@/components/TrunkLoader/useAmountPrompt';

let mockPrompt: unknown = null;

jest.mock('react', () => ({
  useState: () => [
    mockPrompt,
    (next: unknown) => (mockPrompt = typeof next === 'function' ? next(mockPrompt) : next),
  ],
}));

const dragged = { item: 'dynamite', from: 'inventory' } as const;
const move = jest.fn();

// Called again after each change, as a rerender would
const render = (movable: number) => readPrompt({ movableCount: () => movable, move });

describe('useAmountPrompt', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPrompt = null;
  });

  it('moves a single item without asking', () => {
    render(1).drop(dragged);

    expect(move).toHaveBeenCalledWith(dragged, 1);
    expect(render(1).prompt).toBeNull();
  });

  it('does nothing when no item can be moved', () => {
    render(0).drop(dragged);

    expect(move).not.toHaveBeenCalled();
    expect(render(0).prompt).toBeNull();
  });

  it('asks about more than one, offering all of them', () => {
    render(3).drop(dragged);

    expect(move).not.toHaveBeenCalled();
    expect(render(3).prompt).toEqual({ ...dragged, amount: 3, max: 3 });
  });

  it('moves the chosen amount and closes', () => {
    render(3).drop(dragged);
    render(3).changeAmount(2);
    render(3).confirm();

    expect(move).toHaveBeenCalledWith(expect.objectContaining(dragged), 2);
    expect(render(3).prompt).toBeNull();
  });

  it('moves nothing when cancelled', () => {
    render(3).drop(dragged);
    render(3).cancel();

    expect(move).not.toHaveBeenCalled();
    expect(render(3).prompt).toBeNull();
  });
});
