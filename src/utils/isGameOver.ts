import type { GameEntities } from '@/game/entities';

/** True once the gasoline or the air has run out. */
export const isGameOver = ({ gasoline, air }: GameEntities) => gasoline <= 0 || air <= 0;
