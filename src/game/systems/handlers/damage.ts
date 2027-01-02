import { clampFrameDelta } from '@engine/loop/frame';
import type { GameSystem } from '@engine/loop/types';

import { DAMAGE_IMMUNITY_DURATION, type GameEntities } from '@/game/entities';

/** Takes the damage from the shield first and the rest from the hull. */
export function mutateApplyDamage(entities: GameEntities, amount: number) {
  const absorbed = Math.min(entities.shield, amount);

  entities.shield -= absorbed;
  entities.health = Math.max(0, entities.health - (amount - absorbed));
}

/** Damages the submarine unless the submarine is still immortal after the last hit. Returns whether it did. */
export function mutateTakeDamage(entities: GameEntities, amount: number) {
  if (entities.immunityTime > 0) return false;

  mutateApplyDamage(entities, amount);
  entities.immunityTime = DAMAGE_IMMUNITY_DURATION;

  return true;
}

/** Runs the immortality down. */
export const DamageHandler: GameSystem<GameEntities> = (entities, { time }) => {
  entities.immunityTime = Math.max(0, entities.immunityTime - clampFrameDelta(time.delta));

  return entities;
};
