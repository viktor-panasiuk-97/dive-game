import { Sprite } from '@engine/ui/Sprite/Sprite';

import { SUBMARINES, type Submarine } from '@/constants/submarines';
import { SPRITE_SOURCES } from '@/game/spriteSources';

const FRAME_SIZE = 200; // sheet px
const FRAMES = 6;

type SubmarineDrillProps = {
  submarine: Submarine;
  scale: number; // dp per sheet px
};

export function SubmarineDrill({ submarine, scale }: SubmarineDrillProps) {
  const sheet = {
    source: SPRITE_SOURCES[SUBMARINES[submarine].drillSprite].source,
    width: FRAME_SIZE * FRAMES,
    height: FRAME_SIZE,
    cellWidth: FRAME_SIZE,
  };

  return <Sprite sheet={sheet} scale={scale} />;
}
