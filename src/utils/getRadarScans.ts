import { MODULE_HEALTH_CAPACITY } from '@/game/entities';

/** Scans a repaired radar makes before it breaks, each taking `wear` health points. */
export const getRadarScans = (wear: number) => Math.ceil(MODULE_HEALTH_CAPACITY / wear);
