import type { GameEntities } from '@/game/entities';
import { isSunk } from './isSunk';

/** True once the health has run out or the submarine has sunk to the ground without gasoline. */
export const isGameOver = (entities: GameEntities) => entities.health <= 0 || isSunk(entities);
