import { registerSounds, type SoundTable } from '@engine/audio/soundRegistry';

import deepDrone from '@assets/sounds/background/deep_4_loop.mp3';
import airRelease from '@assets/sounds/effects/air_release.mp3';
import clickThud from '@assets/sounds/effects/click_thud.mp3';
import mineBeep from '@assets/sounds/effects/beep_3.mp3';
import mineExplosion from '@assets/sounds/effects/crack_3.mp3';
import drillDirt from '@assets/sounds/effects/drill_dirt_2.mp3';
import drillIdle from '@assets/sounds/effects/drill_idle.mp3';
import drillRock from '@assets/sounds/effects/drill_rock_1.mp3';
import groundBreak from '@assets/sounds/effects/tile_dirt_collapse_3.mp3';
import klaxon from '@assets/sounds/effects/klaxon_3.mp3';
import oilSpill from '@assets/sounds/effects/oil_splash.mp3';
import pickup from '@assets/sounds/effects/pickup_gem.mp3';
import radarPing from '@assets/sounds/effects/radar_ping.mp3';
import submarineSwim from '@assets/sounds/effects/sub_engine_propfan_1.mp3';
import conveyor from '@assets/sounds/effects/unloading_conveyor.mp3';

const SOUNDS = {
  airRelease: { source: airRelease, level: 0.8 },
  clickThud: { source: clickThud, level: 1 },
  conveyor: { source: conveyor, level: 0.4 },
  deepDrone: { source: deepDrone, level: 0.2 },
  drillDirt: { source: drillDirt, level: 0.5 },
  drillIdle: { source: drillIdle, level: 0.085 },
  drillRock: { source: drillRock, level: 0.9 },
  groundBreak: { source: groundBreak, level: 1 },
  klaxon: { source: klaxon, level: 0.5 },
  mineBeep: { source: mineBeep, level: 0.2 },
  mineExplosion: { source: mineExplosion, level: 1 },
  oilSpill: { source: oilSpill, level: 0.7 },
  pickup: { source: pickup, level: 0.45 },
  radarPing: { source: radarPing, level: 0.6 },
  submarineSwim: { source: submarineSwim, level: 0.39 },
} satisfies SoundTable;

registerSounds(SOUNDS, (id) => id === 'deepDrone');
