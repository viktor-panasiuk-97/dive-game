import type { FrameRate } from '@engine/constants/frameRates';

import { getDefaultGraphicsQuality, type GraphicsQuality } from './graphicsQuality';

export const GRAPHICS_PRESETS = [
  'powerSaver',
  'performance',
  'balanced',
  'ultra',
  'custom',
] as const;

export type GraphicsPreset = (typeof GRAPHICS_PRESETS)[number];

type FixedGraphicsPreset = Exclude<GraphicsPreset, 'custom'>;

export const GRAPHICS_PRESET_SETTINGS: Record<
  FixedGraphicsPreset,
  { graphicsQuality: GraphicsQuality; frameRate: FrameRate }
> = {
  powerSaver: { graphicsQuality: 'veryLow', frameRate: '30' },
  performance: { graphicsQuality: 'low', frameRate: '60' },
  balanced: { graphicsQuality: 'medium', frameRate: '60' },
  ultra: { graphicsQuality: 'high', frameRate: '90' },
};

/** Presets with the plants swaying; they stand still in the others. */
export const SWAYING_PLANTS_PRESETS: ReadonlySet<GraphicsPreset> = new Set(['balanced', 'ultra']);

/** Presets with glints drifting over the spilled oil. */
export const OIL_GLINTS_PRESETS: ReadonlySet<GraphicsPreset> = new Set(['balanced', 'ultra']);

/** Presets with the clouds of small fish and medusas standing still. */
export const STILL_CLOUDS_PRESETS: ReadonlySet<GraphicsPreset> = new Set(['powerSaver']);

const DEFAULT_PRESET_BY_QUALITY: Record<GraphicsQuality, FixedGraphicsPreset> = {
  veryLow: 'powerSaver',
  low: 'performance',
  medium: 'balanced',
  // Keeps 60 FPS even on strong devices
  high: 'balanced',
};

/** First-launch preset from the device screen and RAM. */
export function getDefaultGraphicsPreset(): FixedGraphicsPreset {
  return DEFAULT_PRESET_BY_QUALITY[getDefaultGraphicsQuality()];
}
