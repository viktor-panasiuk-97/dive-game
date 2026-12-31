import { GAME_OVER_SYSTEMS, SYSTEMS } from '@/game/systems';
import { DynamiteHandler } from '@/game/systems/handlers/dynamite';
// The mock makes it a plain function, so it is called without rendering
import { useGameOver as readGameOver } from '@/hooks/useGameOver';

jest.mock('@engine/EngineGameScene/hooks/useLoopValue', () => ({
  useLoopValue: (loop: unknown, select: (value: unknown) => unknown) => select(loop),
}));

const read = (health: number, dynamites: number, explosions = 0) => {
  const entities = {
    health,
    gasoline: 1,
    dynamites: Array(dynamites).fill({}),
    explosions: Array(explosions).fill({}),
  };

  return readGameOver({ entities } as unknown as Parameters<typeof readGameOver>[0]);
};

describe('useGameOver', () => {
  it('runs the whole game while it goes on', () => {
    expect(read(100, 1)).toEqual({ systems: SYSTEMS, running: true, showsGameOver: false });
  });

  it('waits for a lit dynamite after the game is over', () => {
    expect(read(0, 1)).toEqual({
      systems: GAME_OVER_SYSTEMS,
      running: true,
      showsGameOver: false,
    });
    expect(GAME_OVER_SYSTEMS).toContain(DynamiteHandler);
  });

  it('waits for the explosions', () => {
    expect(read(0, 0, 1)).toMatchObject({ running: true, showsGameOver: false });
  });

  it('stops once nothing is left to blow up', () => {
    expect(read(0, 0)).toMatchObject({ running: false, showsGameOver: true });
  });
});
