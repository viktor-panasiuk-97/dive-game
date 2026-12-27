import upgrades from '@assets/boatUpgrades.json';

import type { Boat } from './boats';
import type { UpgradeLevel, UpgradeModule } from './upgrades';

export type BoatModule = keyof (typeof upgrades)[Boat];

/** Typed view of `assets/boatUpgrades.json`, the levels of each boat's modules. */
export const BOAT_UPGRADES: Record<Boat, Record<BoatModule, UpgradeLevel[]>> = upgrades;

export const BOAT_MODULES = Object.keys(upgrades.minnow) as BoatModule[];

/** The boat stat each module raises. */
export const BOAT_MODULE_STATS = {
  gasoline: 'gasolineCapacity',
  air: 'airCapacity',
  trunk: 'trunkCapacity',
  gasolineRefill: 'gasolineRefillRate',
  airRefill: 'airRefillRate',
  unload: 'unloadStep',
} as const satisfies Record<BoatModule, string>;

/** Icon of each module, borrowed from the submarine ones. */
export const BOAT_MODULE_ICONS: Record<BoatModule, UpgradeModule> = {
  gasoline: 'gasoline',
  air: 'air',
  trunk: 'trunk',
  gasolineRefill: 'gasoline',
  airRefill: 'air',
  unload: 'trunk',
};

/** Modules that raise a speed, marked with a timer. */
export const TIMED_BOAT_MODULES: readonly BoatModule[] = ['gasolineRefill', 'airRefill', 'unload'];
