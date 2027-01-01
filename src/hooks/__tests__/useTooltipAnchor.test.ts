// The mocks make it a plain function, so it is called without rendering
import { useTooltipAnchor as readAnchor } from '@/hooks/useTooltipAnchor';

let mockAnchor: unknown = null;
const mockRef = { current: null as unknown };

jest.mock('react', () => ({
  useRef: () => mockRef,
  useState: () => [mockAnchor, (next: unknown) => (mockAnchor = next)],
}));

// Called again after each change, as a rerender would
const render = () => readAnchor();

describe('useTooltipAnchor', () => {
  beforeEach(() => {
    mockAnchor = null;
    mockRef.current = {
      measureInWindow: (done: (...rect: number[]) => void) => done(10, 20, 30, 40),
    };
  });

  it('measures the view on open and clears on close', () => {
    render().open();

    expect(render().anchor).toEqual({ x: 10, y: 20, width: 30, height: 40 });

    render().close();

    expect(render().anchor).toBeNull();
  });

  it('does nothing without a view', () => {
    mockRef.current = null;
    render().open();

    expect(render().anchor).toBeNull();
  });
});
