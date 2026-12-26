import { AIR_CAPACITY, GASOLINE_CAPACITY, type GameEntities } from '@/game/entities';

// From the most urgent level.
const ALARM_LEVELS = [
  { progress: 0.05, period: 500 }, // ms
  { progress: 0.1, period: 1000 }, // ms
  { progress: 0.15, period: 2000 }, // ms
];

/** Ms between alarms for the lower of gasoline and air, or null while both are above 15%. */
export const getAlarmPeriod = ({ gasoline, air }: GameEntities) => {
  const progress = Math.min(gasoline / GASOLINE_CAPACITY, air / AIR_CAPACITY);

  return ALARM_LEVELS.find((level) => progress <= level.progress)?.period ?? null;
};
