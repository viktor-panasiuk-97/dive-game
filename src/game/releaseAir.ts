import { canReleaseAir } from '@/utils/canReleaseAir';
import type { GameEntities } from './entities';

const FULL_TANK_BLOW_TIME = 10000; // ms of rising
const BLOW_IMPULSE = 1.2; // world px / ms

/** Empties the air tank to push the submarine up, the longer the more air there was. */
export function mutateReleaseAir(entities: GameEntities) {
  if (!canReleaseAir(entities)) return;

  entities.airBlowTime = (entities.air / entities.modules.air) * FULL_TANK_BLOW_TIME;
  entities.air = 0;
  entities.submarine.velocity.y = BLOW_IMPULSE;
  entities.sounds.push('airRelease');
}
