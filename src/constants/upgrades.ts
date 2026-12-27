import upgrades from '@assets/upgrades.json';

import type { Submarine } from '@/constants/submarines';

export type UpgradeModule = keyof (typeof upgrades)[Submarine];

export type UpgradeLevel = {
  price: number; // credits
  value: number; // total at this level, in the module's unit
  step: number; // gain over the previous level
};

/** Typed view of `assets/upgrades.json`, the levels of each submarine's modules. */
export const UPGRADES: Record<Submarine, Record<UpgradeModule, UpgradeLevel[]>> = upgrades;

export const UPGRADE_MODULES = Object.keys(upgrades.shrimp) as UpgradeModule[];
