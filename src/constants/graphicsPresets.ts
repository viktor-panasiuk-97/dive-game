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
