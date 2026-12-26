import { createGameLoop } from '@engine/loop/createGameLoop';

test('the engine game loop runs the game systems', () => {
  let frame: FrameRequestCallback = () => {};
  jest.spyOn(globalThis, 'requestAnimationFrame').mockImplementation((callback) => {
    frame = callback;
    return 1;
  });
  const system = jest.fn((entities) => entities);
  const entities = { camera: { x: 0, y: 0, scale: 1 } };
  const loop = createGameLoop(entities);
  loop.setSystems([system]);

  loop.start();
  frame(16);
  loop.stop();

  expect(system).toHaveBeenCalledWith(entities, expect.anything());
});
