import upgrades from '@assets/upgrades.json';

import type { Submarine } from '@/constants/submarines';
import type { GroundType } from '@/utils/getGroundTypes';

export type UpgradeModule = keyof (typeof upgrades)[Submarine];

export type UpgradeLevel = {
  price: number; // credits
  value: number; // total at this level, in the module's unit
  step: number; // gain over the previous level
  /** Gives more than the usual levels, marked with a star. */
  milestone?: boolean;
};

/** What a module gives: its main value and what only some modules have. */
export type ModuleStats = {
  value: number;
  /** Of the body. */
  maxDepth?: number; // m
  /** Of the radar. */
  radarWear?: number; // health points per scan
  /** Of the burr: it doesn't heat up in this ground and softer ones. */
  coolGround?: GroundType;
};

/** Typed view of `assets/upgrades.json`, the levels of each submarine's modules. */
export const UPGRADES = upgrades as Record<
  Submarine,
  Record<UpgradeModule, (UpgradeLevel & ModuleStats)[]>
>;

export const UPGRADE_MODULES = Object.keys(upgrades.shrimp) as UpgradeModule[];
