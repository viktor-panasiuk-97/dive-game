import { registerSounds, type SoundTable } from '@engine/audio/soundRegistry';

import deepDrone from '@assets/sounds/background/deep_drone.mp3';
import submarineDrill from '@assets/sounds/effects/submarine_drill.mp3';
import submarineSwim from '@assets/sounds/effects/sub_engine_propfan_1.wav';

const SOUNDS = {
  deepDrone: { source: deepDrone, level: 0.6 },
  submarineDrill: { source: submarineDrill, level: 0.5 },
  submarineSwim: { source: submarineSwim, level: 0.3 },
} satisfies SoundTable;

registerSounds(SOUNDS, (id) => id === 'deepDrone');
