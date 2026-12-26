import { useEffect, useState } from 'react';

import { createGameLoop } from '@engine/loop/createGameLoop';

/** True once the engine's game loop has run its first frame. */
export function useEngineCheck() {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const loop = createGameLoop({ camera: { x: 0, y: 0, scale: 1 } });
    const unsubscribe = loop.subscribe(() => {
      setConnected(true);
      loop.stop();
    });
    loop.start();

    return () => {
      unsubscribe();
      loop.stop();
    };
  }, []);

  return connected;
}
