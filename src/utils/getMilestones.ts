import type { UpgradeLevel } from '@/constants/upgrades';

/** Numbers of the milestone levels, the first level being 1. */
export const getMilestones = (levels: readonly UpgradeLevel[]) =>
  levels.flatMap(({ milestone }, index) => (milestone ? [index + 1] : []));
