import { CELL_SIZE } from '@/game/entities';

/** World px of the middle of the column or level. */
export const getCellCenter = (index: number) => (index + 0.5) * CELL_SIZE;
