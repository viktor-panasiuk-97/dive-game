import type { GameEntities } from '@/game/entities';

// From the most urgent level.
const ALARM_LEVELS = [
  { progress: 0.05, period: 500 }, // ms
  { progress: 0.1, period: 1000 }, // ms
  { progress: 0.2, period: 2000 }, // ms
];

/** Ms between alarms for the lower of gasoline and air, or null while both are above 20%. */
export const getAlarmPeriod = ({ gasoline, air, capacity }: GameEntities) => {
  const progress = Math.min(gasoline / capacity.gasoline, air / capacity.air);

  return ALARM_LEVELS.find((level) => progress <= level.progress)?.period ?? null;
};
