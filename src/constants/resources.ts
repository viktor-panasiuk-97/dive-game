import resources from '@assets/resources.json';
import type { SPRITE_SOURCES } from '@/game/spriteSources';

export type Resource = keyof typeof resources;

type ResourceConfig = {
  /** Level map char of the ground cell that hides it. */
  char: string;
  /** Part of the ground cells that get it, 0 to 1. */
  chance: number;
  /** Cells below the first ground row where it starts to appear. */
  minDepth: number;
  price: number; // credits per kg
  /** Min and max kg one cell usually yields. */
  regularNumberInTile: [number, number];
  explosionSprite: keyof typeof SPRITE_SOURCES;
  heapSprite: keyof typeof SPRITE_SOURCES;
  /** Cell of the resource in `heapSprite`. */
  heapColumn: number;
};

/** Typed view of `assets/resources.json`, the only list of resources. */
export const RESOURCES = resources as unknown as Record<Resource, ResourceConfig>;

export const RESOURCE_NAMES = Object.keys(resources) as Resource[];

/** A value for every resource, made by `getValue`. */
export const mapResources = <T>(getValue: (resource: Resource) => T) =>
  Object.fromEntries(RESOURCE_NAMES.map((name) => [name, getValue(name)])) as Record<Resource, T>;

export const RESOURCE_PRICES = mapResources((resource) => RESOURCES[resource].price);
